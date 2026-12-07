---
layout: default
title: Home
---

<section class="hero">
  <div class="wrap hero__inner">
    <img class="hero__avatar" src="{{ '/' | append: site.logo | relative_url }}" alt="Christopher Steven Marcum">
    <div>
      <span class="hero__eyebrow">Open Science · Data Policy · Mathematical Sociology</span>
      <h1>Christopher Steven Marcum, Ph.D.</h1>
      <p class="lede">
        Open science advocate, mathematical sociologist, gerontologist, and science policy wonk.
        Independent Consultant and Former White House Official.
      </p>
      <div class="pill-row">
        <a class="btn" href="{{ site.blog_url }}">Read the Blog</a>
        <a class="btn ghost" href="{{ '/cv' | relative_url }}">View CV</a>
      </div>
    </div>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <div class="block__head">
      <h2>On Bluesky</h2>
      <a class="more" href="https://bsky.app/profile/{{ site.bluesky_handle }}" target="_blank" rel="noopener">@{{ site.bluesky_handle }} →</a>
    </div>
    <div id="bluesky-feed" data-handle="{{ site.bluesky_handle }}">
      <p class="loading-note">Loading recent posts…</p>
    </div>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <div class="block__head">
      <h2>Open Evidence Blog</h2>
      <a class="more" href="{{ site.blog_url }}">All posts →</a>
    </div>
    <p class="loading-note" style="margin-top:-8px;">
      Indexed by <a href="https://rogue-scholar.org/communities/chrismarcum/records?q=&amp;l=list&amp;p=1&amp;s=10&amp;sort=newest" target="_blank" rel="noopener">Rogue Scholar</a>.
    </p>
    <div id="blog-feed" data-feed="{{ site.blog_url }}feed.atom" data-home="{{ site.blog_url }}">
      <p class="loading-note">Loading latest posts…</p>
    </div>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <h2>Current and Former Roles</h2>

    <h3>Current</h3>
    <ul class="link-list">
      <li>Independent Consultant; Senior Advisor for Data Policy at the Federation of American Scientists; Senior Fellow at the Data Foundation.</li>
      <li>Chair, PREreview Scientific Advisory Committee.</li>
      <li>Vice President &amp; Treasurer, ASAPbio.</li>
    </ul>

    <h3>Former</h3>
    <ul class="link-list">
      <li>Assistant Director for Open Science and Data Policy, White House Office of Science and Technology Policy.</li>
      <li>Senior Statistician and Senior Scientist, White House Office of Management and Budget.</li>
      <li>Staff Scientist, National Human Genome Research Institute (NHGRI), National Institutes of Health.</li>
      <li>Staff Scientist, National Institute of Allergy and Infectious Diseases (NIAID), National Institutes of Health.</li>
    </ul>

    <div class="pill-row" style="margin-top:20px;">
      <a class="pill" href="https://orcid.org/0000-0002-0899-6143" target="_blank" rel="noopener">ORCID ↗</a>
      <a class="pill" href="https://www.linkedin.com/in/christopher-steven-marcum-15b88249/" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="pill" href="https://github.com/cmarcum" target="_blank" rel="noopener">GitHub ↗</a>
      <a class="pill" href="https://sciences.social/@csmarcum" target="_blank" rel="noopener">Mastodon ↗</a>
    </div>
  </div>
</section>

<section class="block">
  <div class="wrap">
    <details>
      <summary>Biography</summary>
      <p>
        I hold a master's degree in Demographic Analysis (2007) and a doctorate in Sociology (2011) from the
        University of California, Irvine. A mathematical sociologist by training, I served as a research
        associate in the Networks, Computation, and Social Dynamics Lab at CALIT2 while completing my doctoral
        research, which focused on how <a href="https://osf.io/6bjuw/" target="_blank" rel="noopener">aging and health shape changes in daily social contact</a>.
        I completed a postdoctoral fellowship in economics and statistics at the RAND Corporation, where I developed
        mixed <a href="https://link.springer.com/chapter/10.1007/978-1-4614-5474-8_13" target="_blank" rel="noopener">mathematical models of influenza vaccination decision behavior</a> using real-world data.
      </p>
      <p>
        Shortly after my postdoctoral training I was recruited into the
        <a href="https://irp.nih.gov/blog/post/2019/12/the-social-side-of-health" target="_blank" rel="noopener">Intramural Research Program</a>
        at the National Human Genome Research Institute (NHGRI) as a staff scientist-methodologist. My research, housed
        since 2013 in the Social Networks Methods Section of the Social and Behavioral Research Branch (SBRB), had two
        arms: a substantive arm focused on understanding how
        <a href="https://pubmed.ncbi.nlm.nih.gov/33777396/" target="_blank" rel="noopener">genetic risk information flows in human social networks</a>
        and a methodological arm focused on developing, validating, and applying novel approaches to the collection,
        storage, and <a href="https://pubmed.ncbi.nlm.nih.gov/33025459/" target="_blank" rel="noopener">analysis of complex dynamical datasets</a>.
        My service responsibilities at NHGRI included training and mentorship of research fellows, managing lab
        resources for SBRB, and serving on the Scientific Review and Data Access Committees as the Genomics and
        Society representative.
      </p>
      <p>
        I joined the <a href="https://www.niaid.nih.gov/research/data-science" target="_blank" rel="noopener">Office of Data Science and Emerging Technologies</a>
        at the National Institute of Allergy and Infectious Diseases (NIAID) in 2020 as a detailee, serving as the
        Genomic Program Administrator and Chair of the Data Access Committee for NIAID.
      </p>
      <p>
        In May 2021, I was appointed to President Biden's
        <a href="https://www.whitehouse.gov/ostp/news-updates/2021/06/25/the-biden-administrations-scientific-integrity-task-force-seeks-ideas-from-the-american-people/" target="_blank" rel="noopener">Scientific Integrity Fast Track Action Committee</a>
        to represent the National Institutes of Health&mdash;a whole-of-government effort on scientific integrity within
        the federal scientific workforce, led by the White House Office of Science and Technology Policy under the
        Presidential Memorandum on
        <a href="https://www.whitehouse.gov/briefing-room/presidential-actions/2021/01/27/memorandum-on-restoring-trust-in-government-through-scientific-integrity-and-evidence-based-policymaking/" target="_blank" rel="noopener">Restoring Trust in Government Through Scientific Integrity and Evidence-Based Policymaking</a>.
        Right before the <a href="https://www.whitehouse.gov/ostp/news-updates/2022/01/11/white-house-office-of-science-technology-policy-releases-scientific-integrity-task-force-report/" target="_blank" rel="noopener">report was published</a>,
        I joined OSTP to help lead this work.
      </p>
      <p>
        As the Assistant Director for Open Science and Data Policy at OSTP, I oversaw science policies that led to the
        <a href="https://bidenwhitehouse.archives.gov/wp-content/uploads/2022/08/08-2022-OSTP-Public-Access-Memo.pdf" target="_blank" rel="noopener">2022 OSTP Public Access Memo</a>,
        the <a href="https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/01/01-2023-Framework-for-Federal-Scientific-Integrity-Policy-and-Practice.pdf" target="_blank" rel="noopener">2023 Federal Scientific Integrity Framework</a>,
        and the White House declaring
        <a href="https://bidenwhitehouse.archives.gov/ostp/news-updates/2023/01/11/fact-sheet-biden-harris-administration-announces-new-actions-to-advance-open-and-equitable-research/" target="_blank" rel="noopener">2023 a Year of Open Science</a>.
        I chartered and co-chaired two National Science and Technology Council subcommittees: Open Science and
        Scientific Integrity.
      </p>
      <p>
        As a Senior Statistician and Senior Scientist in OMB's Office of Information and Regulatory Affairs, I led an
        information-policy portfolio covering federal statistical and science agencies, including data access, research
        security, information quality, cybersecurity, and artificial intelligence. I co-authored OMB Memoranda on Open
        Government Data Access and Management
        <a href="https://whitehouse.gov/wp-content/uploads/2025/01/M-25-05-Phase-2-Implementation-of-the-Foundations-for-Evidence-Based-Policymaking-Act-of-2018-Open-Government-Data-Access-and-Management-Guidance.pdf" target="_blank" rel="noopener">(M-25-05)</a>
        and Accelerating Federal Use of AI
        <a href="https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf" target="_blank" rel="noopener">(M-25-21)</a>,
        among other Executive Branch information policies. I chaired the Federal Statistical Research Data Center
        Program Executive Committee and served as OMB liaison for the Interagency Council on Statistical Policy's
        Subcommittee on Cybersecurity, as well as the Aging Forum and Children's Forum.
      </p>
      <p>
        Outside of work, I'm an avid nature enthusiast who enjoys adventuring outdoors with my kiddo. We have a doggo,
        Tanner the Mayor, and a kitty, Lucy Lou Louise.
      </p>
    </details>
  </div>
</section>
