---
title: "Tech Tips: Installing HIP/ROCm for GPGPU Programming, the safe way."
date: 2025-04-07T18:48:03+01:00
summary: "Using Distrobox to install HIP/ROCm without touching your system's GPU drivers."
description: "Using Distrobox to install HIP/ROCm without touching your system's GPU drivers."
categories: ["tech-tips"]
tags: ["docker", "gpgpu", "linux", "technology", "tutorial"]
showTags: true
readTime: true
aliases: ["/2025/04/07/tech-tips-installing-hip-rocm-for-gpgpu-programming-the-safe-way/"] # old WordPress address
---

## Brief introduction

Hello there! I’ll try to keep things short and focused on this post so I’ll just explain why I decided to write it and who may benefit from it. If you’re like me and you: a) are learning how to program GPU’s, b) are running a Linux system as your main operating system where you need it for many uses such as coding and gaming, and c) use an AMD GPU, then this post is very likely for you.

The documentation on [HIP](https://github.com/ROCm/hip) is quite slim and I’ve run into issues when trying to install where the installation replaced my default drivers used in PopOS for my current AMD 7900 GRE. I noticed this initially due to a huge impact in gaming performance (once again, this is my main computer which I use for everything I do on a computer) and system stability since I assume PopOS expects you to use the drivers it brings bundled with which are good for most user’s.

## Introducing Distrobox

So you want to code HIP and you don’t want your system to be affected? What’s the simplest solution? Use a distrobox! Distroboxes are containers that you use as a safe sandbox environment. Better said in their own words:

> Distrobox uses `podman`, `docker` or `lilipod` to create containers using the Linux distribution of your choice. The created container will be tightly integrated with the host, allowing sharing of the HOME directory of the user, external storage, external USB devices and graphical apps (X11/Wayland), and audio.

Note you need one of the above mentioned container engines such as, podman, docker or lilipod. I personally am learning to use podman but docker should be the safest as it’s the most widely used.

Once you have your container engine and distrobox installed, creating a new container is as simple as typing:

```bash
distrobox create -i ubuntu:24.04 -n <name>
```

I’ll use Ubuntu 24 as it’s the one I’m the most comfortable with and it’s usually the most beginner friendly of the distros and you can give the name that you want. And now to get into your fancy new distro, just type:

```bash
distrobox enter <name>
```

![](image.png)

As simple as that, it’s kind of weird. You can make it fancier as I know there are some terminals that can show you that you’re now inside a container.

## Install HIP

Now for the fun part, I’ve had to do some trial and error as the commands available in the [AMD official documentation](https://rocm.docs.amd.com/projects/install-on-linux/en/latest/install/quick-start.html) don’t work straight out of the box, at least for me. So these are the steps I followed to get it up and running:

```bash
sudo apt update && sudo apt upgrade
cd ~/Downloads
wget https://repo.radeon.com/amdgpu-install/6.3.3/ubuntu/noble/amdgpu-install_6.3.60303-1_all.deb
sudo apt install ./amdgpu-install_6.3.60303-1_all.deb
amdgpu-install --usecase=rocm --no-dkms
```

You should now be ready. To test you can use one of the examples in the [official examples repo](https://github.com/ROCm/rocm-examples). Personally, it was a bit overwhelming for me so I just stitched some [example](https://github.com/diniscanastro/gpu-studies/tree/main/LowLevel/HIP/Examples) for my personal use together with a super basic Makefile so you can start dipping your toes on GPU programming 🙂.

## Extra considerations

To exit the container you just need to press *ctrl + D* or type *logout* and you’ll be back to your main OS.

You may also need to stop the containers which you can do in either distrobox or in your container engine. For simplicity sake, this is how you can do it in distrobox:

```bash
distrobox stop <name>
```

Easy and safe. Happy coding!
