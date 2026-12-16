---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

# 👨‍💻 About Me
I am an **Autonomous Driving Engineer** at the **2030 LAB, [Yinwang](https://www.yinwang.com/cn/) ([formerly Huawei Intelligent Automotive Solution BU](https://auto.huawei.com/cn/))**. My work is dedicated to developing the next generation of autonomous driving systems, specifically focusing on:

  - **Foundation Models**: VLA/VLM, World Models

  - **End-to-End Autonomous Driving**: PV/BEV Perception, sensor fusion, trajectory planning, perception-action alignment

  - **AI Infra**: Memory Optimization, Streaming Inference, Token Compression

I earned my Master’s degree from the University of Chinese Academy of Sciences, and conducted my research at the Shenzhen Institute of Advanced Technology. Prior to that, I received my Bachelor’s degree with honor from the College of Intelligent Systems Science and Engineering at Harbin Engineering University. My previous research expertise is deeply rooted in classical perception and state estimation, with a specific focus on 6-DoF pose tracking, multi-view geometry, SLAM, and recursive filtering for safety-critical localization.

I have published 2 peer-reviewed SCI journal papers (***IEEE TIM*** , ***MST***), and 3 EI conference papers (***CVPR***, ***MICCAI***, ***IAC***) <a id='total_cit_badge' style='display:none' href='https://scholar.google.com/citations?user=geO5wcwAAAAJ'><img id='total_cit_img' alt="citations"></a>. I am open for the opportunity of collaboration. Feel free to contact me if there's anything I can help you.

<span class='anchor' id='news'></span>

# 📢 News and updates
<div style="max-height: 250px; overflow-y: auto; padding: 10px; border: 1px solid #eee; border-radius: 5px;">
  <ul>
    <li><strong>[2026.11]</strong> Our paper (Streaming Visual Memory) is available on arXiv</li>
    <li><strong>[2026.02]</strong> Our paper (Percept-WAM) was accepted by CVPR 2026</li>
    <li><strong>[2025.10]</strong> Our paper (Monocular-vision-based) was accepted by MST</li>
    <li><strong>[2025.06]</strong> Joined 2030 LAB, Yinwang (Huawei IAS BU)</li>
    <li><strong>[2025.06]</strong> Our paper (Marker-less Head) was accepted by MICCAI 2025</li>
    <li><strong>[2025.04]</strong> Our paper (Real-time Monocular) was accepted by IEEE TIM</li>
    <li><strong>[2024.10]</strong> Create this website</li>
    <li><strong>[2023.02]</strong> Our paper (Model-based visual) was accepted by IAC</li>
    </ul>
</div>

<span class='anchor' id='educations'></span>

# 📖 Educations
- 2022.09 - 2025.06, MSc. Computer Technology, University of Chinese Academy of Science, China (GPA: 3.82/4.00, rank: top 3%)
- 2018.09 - 2022.06, BSc. Automation Engineering, Harbin Engineering University, China (GPA: 92.44/100, rank: top 3%)

<span class='anchor' id='publications'></span>

# 📝 Publications 

<div id="publication-filters" role="group" aria-label="Filter publications by topic" hidden>
  <button type="button" data-publication-filter="all" aria-pressed="true">All</button>
  <button type="button" data-publication-filter="vla" aria-pressed="false">VLA</button>
  <button type="button" data-publication-filter="wam" aria-pressed="false">WAM</button>
  <button type="button" data-publication-filter="pose-tracking" aria-pressed="false">Visual Pose Tracking</button>
  <span class="screen-reader-text" role="status"></span>
</div>
<script src="{{ '/assets/js/publication-filters.js' | relative_url }}" defer></script>

<sup>&#42;</sup>Equal contribution. <sup>&#8224;</sup>Corresponding authors.

<div class='paper-box' data-publication-topic="wam"><div class='paper-box-image'><div><div class="badge">Generative WAM</div><a href='images/streaming-visual-memory.png'><img src='images/streaming-visual-memory.png' alt="Streaming visual memory" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

Streaming Visual Memory for Generative World-Action Models

Shizhuo Zhang<sup>&#42;</sup>, ..., **Hao Tang**<sup>&#8224;</sup>, ..., Xiaodan Liang

*arXiv preprint arXiv:2611.40433*, 2026

[**Paper**](https://arxiv.org/abs/2611.40433)
- fixed-size streaming memory for diffusion WAMs, requiring no backbone changes and only one memory read per request
- 21.3% success on six RoboDojo tasks and 116/120 across six Unitree G1-D conditions, outperforming no-, window-, and full-history baselines
- 1.119 s median latency (3.9× faster) with ~1.7 GiB less GPU memory overhead than full-history on one RTX 5090
</div>
</div>

<div class='paper-box' data-publication-topic="vla"><div class='paper-box-image'><div><div class="badge">Driving VLA</div><a href='images/percept-wam.jpg'><img src='images/percept-wam.jpg' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

Percept-WAM: Perception-Enhanced World-Awareness-Action Model for Robust End-to-End Autonomous Driving

Jianhua Han, ..., **Hao Tang**, ..., Hang Xu<sup>&#8224;</sup>

*Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)*, 2026, Accepted (**CCF-A**)

<strong><span class='show_paper_citations' data='geO5wcwAAAAJ:ufrVoPGSRksC'></span></strong>[**Paper**](https://arxiv.org/abs/2511.19221) [**Video**](https://www.youtube.com/watch?v=YLM0_YLPZxk&t=93s)
- unified World-PV/BEV tokenization with grid-conditioned, IoU-aware decoding
- memory-enabled recursive inference for temporally consistent perception
- World-Action tokens align PV, BEV, and ego status with driving actions
- SOTA perception and planning on nuScenes and NAVSIM
</div>
</div>

<div class='paper-box' data-publication-topic="pose-tracking"><div class='paper-box-image'><div><div class="badge">Spacecraft Pose Tracking</div><a href='images/mst.jpg'><img src='images/mst.jpg' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

Monocular-vision-based non-cooperative spacecraft tracking for close-proximity missions

**Hao Tang**, Chang Liu<sup>&#8224;</sup>, Qiuying Wang, Weiduo Hu

*Measurement Science and Technology*, 2025, Published (**JCR Q1**)

<strong><span class='show_paper_citations' data='geO5wcwAAAAJ:_FxGoFyzp5QC'></span></strong>[**Paper**](https://iopscience.iop.org/article/10.1088/1361-6501/ae1a06/meta)
- 3D boundary and contour parameterization from the spacecraft mesh
- rendering-free 2D-3D matching using geometric and intensity consistency
- Newton-based SO(3) pose estimation with CTRV Cubature Kalman filtering
- 0.6°/0.5% tracking error at 2 ms per frame
</div>
</div>

<div class='paper-box' data-publication-topic="pose-tracking"><div class='paper-box-image'><div><div class="badge">Medical Navigation</div><a href='images/paper4.gif'><img src='images/paper4.gif' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[Marker-less Head Pose Tracking for Image-guided Cerebral Artery Navigation](https://link.springer.com/chapter/10.1007/978-3-032-05114-1_34)

Qiuyin Wang, Pandeng Zhang, Dewei Chen, **Hao Tang**, Chang Liu<sup>&#8224;</sup>, Jia Liu<sup>&#8224;</sup>

*International Conference on Medical Image Computing and Computer Assisted Intervention (MICCAI)*, 2025, Accepted (**CCF-B**)

<strong><span class='show_paper_citations' data='geO5wcwAAAAJ:LkGwnXOMwfcC'></span></strong>[**Paper**](https://papers.miccai.org/miccai-2025/paper/1763_paper.pdf) 
- 3D facial model reconstructed from preoperative MRI
- thin-plate spline descriptors and maximum-weight matching for RGB-D registration
- real-time head pose tracking through SCKF-ICP fusion
</div>
</div>

<div class='paper-box' data-publication-topic="pose-tracking"><div class='paper-box-image'><div><div class="badge">Spacecraft Pose Tracking</div><a href='images/paper3.gif'><img src='images/paper3.gif' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

Real-time Monocular 3D Pose Tracking for Non-cooperative Spacecraft in Close Range

**Hao Tang**, Chang Liu<sup>&#8224;</sup>, Jia Liu, Pandeng Zhang, Weiduo Hu 

*IEEE Transactions on Instrumentation and Measurement*, 2025, Published (**JCR Q1**)

<strong><span class='show_paper_citations' data='geO5wcwAAAAJ:WF5omc3nYNoC'></span></strong>[**Paper**](https://ieeexplore.ieee.org/abstract/document/11002620)
- automatic 3D boundary and contour parameterization from the spacecraft mesh
- 2D-3D matching with a conditional linear random field
- Newton-based real-time SE(3) pose estimation with first-order covariance
- ESKF fusion with second-order autoregression on SE(3)
</div>
</div>

<div class='paper-box paper-box-last' data-publication-topic="pose-tracking"><div class='paper-box-image'><div><div class="badge">Spacecraft Pose Tracking</div><a href='images/iac.png'><img src='images/iac.png' alt="sym" width="100%"></a></div></div>
<div class='paper-box-text' markdown="1">

[Model-based visual 3D pose tracking of non-cooperative spacecraft in Close Range](https://iafastro.directory/iac/paper/id/77170/summary/)

Chang Liu<sup>&#8224;</sup>, **Hao Tang**

*Proceedings of the 74th International Astronautical Congress (IAC)*, 2023, Published

<strong><span class='show_paper_citations' data='geO5wcwAAAAJ:eQOLeE2rZwMC'></span></strong>[**Paper**](https://www.engineeringvillage.com/app/doc/?docid=cpx_M6d3c13d618e770d7715M650410178165153&pageSize=25&index=1&searchId=a9df5555e93749cc9b9c6dc33dedf516&resultsCount=1&usageZone=resultslist&usageOrigin=searchresults&searchType=Quick)
- automatic 3D boundary and contour parameterization from the spacecraft mesh
- truncated Gaussian modeling for data correspondence
- real-time segment-to-line pose estimation with first-order covariance
</div>
</div>

<span class='anchor' id='academic-service'></span>

# 🤝 Academic Service
- Reviewer
  - Conference: ICRA
  - Journal: IEEE RA-L

<span class='anchor' id='honors-and-awards'></span>

# 🎖️ Honors and Awards
- 2024.05	Merit Student Award (top 3%), University of Chinese Academy of Science, China
- 2023.03	Outstanding student award (top 5%), Shenzhen Institute of Advanced Technology, China
- 2022.06	Graduation Thesis Awards (top 1%), Harbin Engineering University, China
- 2022.06	Outstanding Graduate (top 3%), Harbin Engineering University, China
- 2021.10	**National Scholarship** (top 1%), Ministry of Education, China
- 2021.10	1st Prize (top 3%), Ti Cup National Undergraduate Electronic Design Contest, China
- 2020.12	3rd Prize (top 15%), The Chinese Mathematics Competitions, China
- 2020.10	3rd Prize (top 15%), China Undergraduate Mathematical Contest in Modeling, China
- 2020.08	1st Prize (top 5%), Mathematical modeling of the three northeastern provinces League, China

<span class='anchor' id='invited-talks'></span>

# 💬 Invited Talks
- *2023.10*, H. Tang. Model-based visual 3D pose tracking of non-cooperative spacecraft in Close Range, the 74th International Astronautical Congress, Baku, Azerbaijan, October 2023. (invited speaker)

<span class='anchor' id='internships'></span>

# 💻 Internships
***2023.06-2023.08*, Java Developer (full-time intern), Huawei Technologies Co. Ltd., China**
- Code version maintenance, including code testing, updating and security
- Code management for Huawei's corporate-level Code hosting services - Codehub, achieving 10,000+ response one day
- Development of key functions of Codehub for users, finishing a user-friendly search interface finally

***2023.09-2024.01*, TA (part-time), Shenzhen University of Advanced Technology, China**
- Course name: Matrix Theory, one of the major courses for undergraduate students
- Response to course related questions for 300+ students
