(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function timeAgo(dateStr) {
    var date = new Date(dateStr);
    var seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    var units = [
      ["year", 31536000],
      ["month", 2592000],
      ["day", 86400],
      ["hour", 3600],
      ["minute", 60]
    ];
    for (var i = 0; i < units.length; i++) {
      var value = Math.floor(seconds / units[i][1]);
      if (value >= 1) return value + " " + units[i][0] + (value > 1 ? "s" : "") + " ago";
    }
    return "just now";
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str || "";
    return div.innerHTML;
  }

  function stripHtml(html) {
    var div = document.createElement("div");
    div.innerHTML = html || "";
    return div.textContent || "";
  }

  function truncate(str, max) {
    str = (str || "").replace(/\s+/g, " ").trim();
    if (str.length <= max) return str;
    var cut = str.slice(0, max);
    var lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > 0) cut = cut.slice(0, lastSpace);
    return cut + "…";
  }

  // --- Latest blog posts, pulled from the Open Evidence Atom feed:
  //     a brief preview of the newest post, then titles of a few more ---
  var blogEl = document.getElementById("blog-feed");
  if (blogEl) {
    var feedUrl = blogEl.getAttribute("data-feed");
    fetch(feedUrl)
      .then(function (res) { return res.text(); })
      .then(function (text) {
        var xml = new DOMParser().parseFromString(text, "application/xml");
        var entries = Array.prototype.slice.call(xml.querySelectorAll("entry")).slice(0, 6);
        if (!entries.length) {
          blogEl.innerHTML = '<p class="loading-note">No posts yet — check back soon.</p>';
          return;
        }

        function entryTitle(entry) {
          return entry.querySelector("title") ? entry.querySelector("title").textContent : "Untitled";
        }
        function entryHref(entry) {
          var linkEl = entry.querySelector("link");
          return linkEl ? linkEl.getAttribute("href") : "#";
        }

        var latest = entries[0];
        var rest = entries.slice(1, 5);

        var latestTitle = entryTitle(latest);
        var latestHref = entryHref(latest);
        var updated = latest.querySelector("updated") || latest.querySelector("published");
        var dateLabel = updated ? new Date(updated.textContent).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "";

        var summaryText = stripHtml(latest.querySelector("summary") ? latest.querySelector("summary").textContent : "");
        if (!summaryText.trim()) {
          summaryText = stripHtml(latest.querySelector("content") ? latest.querySelector("content").textContent : "");
        }
        var preview = truncate(summaryText, 220);

        var html = '<a class="card" href="' + latestHref + '" style="display:block;">' +
          '<p class="meta">Latest · ' + dateLabel + '</p>' +
          '<h3>' + escapeHtml(latestTitle) + '</h3>' +
          (preview ? '<p>' + escapeHtml(preview) + '</p>' : '') +
          '</a>';

        if (rest.length) {
          html += '<ul class="link-list" style="margin-top:16px;">';
          rest.forEach(function (entry) {
            html += '<li><a href="' + entryHref(entry) + '">' + escapeHtml(entryTitle(entry)) + '</a></li>';
          });
          html += '</ul>';
        }

        blogEl.innerHTML = html;
      })
      .catch(function () {
        blogEl.innerHTML = '<p class="loading-note">Couldn’t load posts right now. <a href="' + blogEl.getAttribute("data-home") + '">Visit the blog directly →</a></p>';
      });
  }

  // --- Recent, original (non-reply, non-repost) Bluesky posts, with media/links ---
  function renderSkyEmbed(embed) {
    if (!embed || !embed.$type) return "";
    var type = embed.$type;

    if (type.indexOf("app.bsky.embed.recordWithMedia") === 0 && embed.media) {
      return renderSkyEmbed(embed.media);
    }

    if (type.indexOf("app.bsky.embed.images") === 0) {
      var imgs = embed.images || [];
      if (!imgs.length) return "";
      var cols = Math.min(imgs.length, 3);
      var html = '<div class="sky-media" style="display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:6px;margin-top:10px;">';
      imgs.forEach(function (img) {
        html += '<img src="' + img.thumb + '" alt="' + escapeHtml(img.alt || "") + '" style="width:100%;height:100%;max-height:220px;object-fit:cover;border-radius:10px;">';
      });
      html += '</div>';
      return html;
    }

    if (type.indexOf("app.bsky.embed.external") === 0) {
      var ext = embed.external || {};
      var domain = "";
      try { domain = new URL(ext.uri).hostname.replace(/^www\./, ""); } catch (e) { domain = ext.uri; }
      return '<a class="sky-link-card" href="' + ext.uri + '" target="_blank" rel="noopener" ' +
        'style="display:flex;gap:10px;margin-top:10px;border:1px solid var(--border);border-radius:10px;overflow:hidden;text-decoration:none;">' +
        (ext.thumb ? '<img src="' + ext.thumb + '" alt="" style="width:84px;height:84px;object-fit:cover;flex-shrink:0;">' : '') +
        '<span style="padding:8px 12px 8px 0;min-width:0;">' +
        '<span style="display:block;font-weight:600;color:var(--ink);font-size:0.9rem;">' + escapeHtml(ext.title || domain) + '</span>' +
        '<span style="display:block;color:var(--muted);font-size:0.8rem;margin-top:2px;">' + escapeHtml(domain) + '</span>' +
        '</span></a>';
    }

    return "";
  }

  var skyEl = document.getElementById("bluesky-feed");
  if (skyEl) {
    var handle = skyEl.getAttribute("data-handle");
    var apiUrl = "https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=" + encodeURIComponent(handle) + "&limit=30";
    fetch(apiUrl)
      .then(function (res) {
        if (!res.ok) throw new Error("bad response");
        return res.json();
      })
      .then(function (data) {
        var items = (data.feed || []).filter(function (item) {
          var isRepost = !!item.reason;
          var isReply = !!(item.post && item.post.record && item.post.record.reply);
          return !isRepost && !isReply;
        }).slice(0, 4);

        if (!items.length) {
          skyEl.innerHTML = '<p class="loading-note">No recent posts.</p>';
          return;
        }

        var html = '<div class="card-grid">';
        items.forEach(function (item) {
          var post = item.post;
          var text = post.record && post.record.text ? post.record.text : "";
          var uri = post.uri || "";
          var rkey = uri.split("/").pop();
          var permalink = "https://bsky.app/profile/" + handle + "/post/" + rkey;

          html += '<div class="card">' +
            '<p style="margin:0;white-space:pre-wrap;color:var(--ink);">' + escapeHtml(text) + '</p>' +
            renderSkyEmbed(post.embed) +
            '<div class="meta" style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;">' +
            '<span>' + timeAgo(post.indexedAt) + '</span>' +
            '<a href="' + permalink + '" target="_blank" rel="noopener">View ↗</a>' +
            '</div>' +
            '</div>';
        });
        html += '</div>';
        skyEl.innerHTML = html;
      })
      .catch(function () {
        skyEl.innerHTML = '<p class="loading-note">Couldn’t load the feed right now. <a href="https://bsky.app/profile/' + handle + '" target="_blank" rel="noopener">View on Bluesky →</a></p>';
      });
  }
})();
