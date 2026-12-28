// Source: https://www.mudali.page/research/r-02/
export const title = "A Real-Time 2D LiDAR-Based Person Detection and Tracking Pipeline for Resource-Constrained Autonomous Mobile Robots in Indoor Environments";
export const authors = [["Nilum Mudaliarachchi", "/"], ["Yasantha Niroshana", "https://yasantha.me/"], ["Odil Janandith", "https://www.linkedin.com/in/odil-janandith-940a63166/?isSelfProfile=false"], ["Sulochana Sooriyaarchchi", "https://uom.lk/staff/Sooriyaraachchi.SJ"]];
export const tags = ["Social Navigation", "DRSPAAM", "Kalman Filtering", "Dynamic Human Motion Prediction", "Person Tracking"];
export const highlights = [["47 ms", "gRPC latency · static"], ["53 ms", "gRPC latency · moving"], ["41%", "MOTA · FROG test set"], ["52% / 37%", "MOTA · own dataset (static / moving)"]];

export const teaser = "Real-time learned 2D LiDAR person detection and tracking on a Raspberry Pi 4 robot, made possible by streaming scans over gRPC to a networked GPU server.";

export const abstract = "Learned person detection and tracking based on 2D LiDAR running in real time is a demanding capability in mobile robots. Currently available detectors assume an onboard GPU accelerator. We distributed the perception and tracking pipeline to a networked GPU server and a robot client, where perception is performed on a Raspberry Pi 4 and the learned person detection and tracking pipeline runs on a networked GPU server. Recent related work runs entirely on an NVIDIA Jetson Xavier NX. In contrast, porting the perception pipeline to a low-resource Raspberry Pi 4 requires a robust communication protocol between the robot and the server. We compare gRPC, DDS, and raw UDP as transport protocols for transmitting LiDAR scans to the networked GPU server for perception. The evaluation is performed on a Kobuki QBot 2 mobile robot with a SLAMTEC RPLiDAR C1 2D LiDAR operating at 10 Hz and a Raspberry Pi 4 as the only onboard computer. The results show that only gRPC meets the 100 ms scan-period deadline by maintaining an end-to-end latency of 47 ms when the robot is static and 53 ms when the robot is moving with a standard deviation below 22 ms in both cases. We implemented the detector by replacing DROW3 fine-tuned on JRDB with the best-performing model on FROG, DR-SPAAM (T = 5). Our implementation gives a Multi-Object Tracking Accuracy (MOTA) of 41% on the FROG test set. We created our own dataset in a university corridor and annotated it with timestamps. Our pipeline reaches a MOTA of 52% when the robot is stationary and 37% when it is moving, despite being deployed in a resource-constrained environment.";

export const contributions = [
  {
    "title": "Distributed perception pipeline",
    "text": "We split the robot system originally running entirely on embedded dedicated GPU to a Raspberry Pi 4 handles onboard perception while learned detection and tracking run on a networked GPU server."
  },
  {
    "title": "Transport protocol comparison",
    "text": "We compare gRPC, DDS and raw UDP for streaming LiDAR scans to the server. Only gRPC meets the 100 ms scan-period deadline, with 47 ms end-to-end latency when static and 53 ms when moving (standard deviation below 22 ms)."
  },
  {
    "title": "Stronger detector",
    "text": "We replace DROW3 (fine-tuned on JRDB) with DR-SPAAM (T = 5) by F. Amodeo et al. [2], the current best model on FROG, reaching 41% MOTA on the FROG test set."
  },
  {
    "title": "Real robot evaluation & dataset",
    "text": "We deploy on a Kobuki QBot 2 with a SLAMTEC RPLiDAR C1 (10 Hz) and record our own timestamp-annotated corridor dataset, reaching 52% MOTA with the robot stationary and 37% while moving."
  }
];

export const results = "End-to-end latency is measured from scan capture on the robot to tracked output from the server. Tracking accuracy is reported as Multi-Object Tracking Accuracy (MOTA).";

export const bibtex = "@misc{mudaliarachchi2026lidar,\n  title  = {A Real-Time 2D LiDAR-Based Person Detection and Tracking Pipeline for Resource-Constrained Autonomous Mobile Robots in Indoor Environments},\n  author = {Mudaliarachchi, Nilum},\n  year   = {2026},\n  note   = {University of Moratuwa}\n}";
