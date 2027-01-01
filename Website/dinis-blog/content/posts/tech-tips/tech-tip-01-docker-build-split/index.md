---
title: "Tech Tips: Splitting docker build and run stages."
date: 2023-02-10T01:24:35+00:00
summary: "Using multi-stage Docker builds to get smaller images."
description: "Using multi-stage Docker builds to get smaller images."
categories: ["tech-tips"]
tags: ["docker", "infrastructure"]
showTags: true
readTime: true
aliases: ["/2023/02/10/tech-tip-1/"] # old WordPress address
---

![](techtips1.png)

Recently I discovered one of the most useful “techniques” you may easily start incorporating in your work. If you are a DevOps and/or Docker Guru you may be asking yourself “I’ve known this for a while now and you’re a moron” but truth is that I only found out about this when I specifically searched for it so it does seem like a hidden secret. So what may it be that is so wonderful and secretive? Docker’s [multi-stage builds](https://docs.docker.com/build/building/multi-stage/). The best part is that not only does it sound simple, it is pretty simple to also start implementing.

## The what?

Multi-stage builds are pretty powerful and I’m sure there are plenty of use-cases but for simplicity’s sake and since this article is targeted towards more novice users I’ll be using a pretty frequent one: separating the build and run containers and keeping only the final usable one.

## The why?

There’s many reasons why this is useful. First and foremost it allows you to have smaller and cleaner containers without any downside that I can think of unless you’re already working with simple enough scenarios where this would only add unnecessary complexity. The containers will be smaller because all the libraries, compilers, tools and intermediary files you won’t need for the pure execution of whatever you’re building most of the times will be bundled together in the container. In my most successful case, I managed to lower the size of a container from 2Gb to 500Mbs so a 25% “compression” which is not too shabby.

Another advantage is that you may be interested in building from a certain root image and running it from another. An usual suspect is when you need a package manager to ease the burden of installing dependencies for the build phase such as the ones present in [Ubuntu’s](https://hub.docker.com/_/ubuntu) or [Alpine’s](https://hub.docker.com/_/alpine) base images and these tools usually take a bit of space that will not be required to execute binaries for example.

One down side I could think of is that it takes longer and it might be an hassle in some more complex scenarios but you can run each phase independently (I’ll show it how below) so basically it can even save you time if your case allows it and you properly set it up.

One major advantage at least for me is the ability to build in whatever image you feel the most comfortable with without concerns if it is the absolute most appropriate one. This is a growth pain that I’m avoiding but when deadlines are getting near, you scrape with what you have.

## The how?

Unfortunately, I can’t use the specific scenario which led me to learn this as it would violate considerably my NDA with the company so I’ll try to make a simple example. In my case I was using some python libraries that required to be compiled using C compilers and some other stuff which I won’t get into much detail. But this is perfect for other languages too. For example, you have java code? Compile it into a fat jar on a container with the JDK available and then run it in a container only having the JRE. It may not look like much but it all adds up.

![Size difference between the same image with only JDK versus only JRE.](imagem.png "Size difference between the same image with only JDK versus only JRE.")

In a C++ project you can just add the compiled binaries to the final container and run it and that’s precisely what I’ll deep dive below to provide you as a simple example. This is how you would make a basic C++ image.

```dockerfile
FROM ubuntu:latest

WORKDIR /home/test/
COPY hello.cpp ./
RUN apt -y update && apt -y upgrade && apt -y install build-essential
RUN g++ hello.cpp -o Hello
CMD ["./Hello"]
```

Now with multistage you would simply do it like the below snippet

```dockerfile
FROM ubuntu:latest AS builder

WORKDIR /home/test/
COPY hello.cpp ./
RUN apt -y update && apt -y upgrade && apt -y install build-essential
RUN g++ hello.cpp -o Hello

FROM ubuntu:latest AS runner

WORKDIR /root/
COPY --from=builder /home/test/Hello ./
CMD ["./Hello"]
```

To run either I simply used the docker build command like so:

```bash
docker build -t <your_name>/<image_name>:<version> .
```

But lets say you only want to rebuild the runner, you may do so by running the same command but with a target. The docker documentation mentions very useful scenarios where this may be useful such as if you want a debug stage, or if you wish to have separate testing and production stages. You can’t use it if for example you only want to build it because it still needs to be sequentially made but for dev environments, e.g.: if you want to know if the compilation goes through, you don’t need to run everything.

```bash
docker build --target runner <your_name>/<image_name>:<version> .
```

And here is the size difference between both. Notice that we are using ubuntu as a base image which is already pretty small but with some more tinkering you can get it even lowered with some more specialised containers.

![Size difference between the same image with single stage versus multi-stage.](imagem-1.png "Size difference between the same image with single stage versus multi-stage.")

Worth noting also in the documentation is that you can build independent local images and import from them using that fancy COPY command.

```dockerfile
COPY --from=dinis:test_cpp /home/test/Hello ./
```

**Disclaimer**: I’m sure there are plenty of cases that this is no good, will make it a lot harder or overall provide a negative experience. I tried really hard to think of some to provide insights here but couldn’t. Even built multi-language dockerfiles with no issue whatsoever and gains in both development time and especially image size. If you do have a case in which this isn’t applicable please do let me know in the comments as I’m very curious and would love to hear about it.
