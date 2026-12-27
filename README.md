<div align="center">

<img src="docs/images/cover.webp" width="100%" alt="Node.js Replicas for Nginx cover with a sample of its code">

# Node.js Replicas for Nginx

**Three containers of the same app, ready to sit behind a load balancer**

<img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js">
<img src="https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white" alt="Express">
<img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker">

</div>

---

## What is inside

- Three copies of one Express app, on ports 4001, 4002 and 4003
- Each copy knows its own name through `APP_NAME`
- `/health` reports which copy answered

> The Nginx configuration itself is not in this repository.

## Run locally

```bash
git clone https://github.com/imamhossenbu/nginx-practice.git
cd nginx-practice
docker compose up --build
```
