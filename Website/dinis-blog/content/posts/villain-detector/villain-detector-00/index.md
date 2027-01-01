---
title: "Villain Detector 00 – Planning"
date: 2021-10-24T11:30:00+01:00
summary: "Goals, architecture and research for the Villain Detector project."
description: "Goals, architecture and research for the Villain Detector project."
categories: ["villain-detector"]
tags: []
showTags: true
readTime: true
aliases: ["/2021/10/24/villain-detector-00-planning/"] # old WordPress address
---

![](post_cover0.png)

Hello there. In this first post about Villain Detector we’ll start with a first overview of the planning process. This process is highly personal and I’m sure I might look back at this example and laugh in a few months/years. There might be systematic ways to process the survey or management 101 concepts I’m not familiar with or you may have alternative ways to schematize a project. Whatever the may be, the goal is to develop a guideline to the project before we start. This post will be more lengthy as it is the first time I present a project planning phase so I’ll describe the process behind the way I do it. That way you can either adopt some of them, adapt to your own method or hopefully it was a good read (Last option is to give me feedback for improvements in the comment’s section).

## Dive head first

To the procrastinators out there, I understand you. You might share the opinion that it’s just better to start by opening that Visual Studio Code (the editor I use by the way) and start typing right away before the excuses start setting in. To a certain degree this is true, if you type long enough and have a realistic goal (you won’t be able to “code” a microwave… I think… I hope so 🙀) you should end up with a final result. The idea is doing it efficiently while focusing on the goals. The survey may be the difference between a successful project or not and, in this context, successful is not necessarily ending up with a working product. Do you intend to develop the project as soon as possible? Perhaps efficiency is a concern and you should evaluate existing skills. Release to the general public? Might require a different level of polish such as usability, resiliency, deployment, etc… evaluations. To practice a certain skill or technology? If you are trying to get yourself acquainted with how Apache’s Kafka works, perhaps you don’t need to spend extra time embellishing your dashboard. This type of decisions won’t be set on stone for now ([Murphy’s Law](https://en.wikipedia.org/wiki/Murphy%27s_law) is a constant) but you need to have an initial guideline to not get overwhelmed by the problem. Which leads us to our first step.

## Define your goals

The first step is to define your goals. Since there are a panoply of project types, there’s also a wide array of goal types. In my opinion, you don’t need to have a “main” goal. You can set multiple goals and iterate as you see fit (or even re-iterate, more on this later). More often than not, I’ll pick a main goal depending on my secondary ones like in the case of Villain Detector. It’s in the secondary goals that I shift my focus and declare intentions such as the technologies I really want to use.

![My objectives for Villain Detector](goals.jpg "My objectives for Villain Detector")

## Architecture Overview

After having the objectives defined, we’ll quickly draw an architecture diagram. Putting stuff into paper is a great way to get yourself organized. This is the part where you deconstruct the problem into building blocks. Not only it is a great exercise, it is also recommended as you can integrate modularity in your code. Who knows you might re-use one of these blocks one day. I like to be realistic and I know it is hard to make a generalized block to use for a next time without conceptualizing what that would be but a small effort goes a long way plus you practice making more generalised blocks and perhaps, later on, you can use the block only as the starting point for a possible next one (for the ctrl+c/ctrl+v aficionados out there).

![Villain Detector Draft Architectures](architecture-2.jpg "Villain Detector Draft Architectures")

As the caption implies at this point you only have a draft. Sometimes you might have a wrong idea or even better, you might come upon a better solution and you might need “to go back to the drawing board”.

## “I’ll scout ahead”

Now it’s time for the technical survey. There’s an expression in Portuguese (my mother tongue) which roughly translates to diagonal reading. According to a quick google search it translates to “skimming” which means briefly read over a document, page, etc… You’ll need to get acquainted with this. In this step you’ll have to search the state of the art on each block of your system.

In the case of Villain Detector, we’ll need to research:

- Which API’s are available with movie data that allow to retrieve the cast.
- Libraries or API’s to get images from the internet.
- Current state of the art on face recognition tech.
- Current state of the art on Emotion Detection tech.

All of those are preliminary questions we need to see answered. You may go as deep as you can but I’m from the opinion that at this stage you should really favor quantity over quality depending on the topic and your objective. In my case, I’ll spend less time worrying about the better API to retrieve movie info and more investigating what are the best options in face recognition. I like to keep the search shallow because problems will always arise and sometimes you can only notice them when you are in fact implementing it. Leave the deeper research to the implementation phase where you can scrutinize every detail of what you’re working with.

If solving the problem isn’t an option, you need to change your plan. Search for alternative methods to do what you initially planned, if that is still impossible, you need bigger changes, perhaps in the architecture. Keep re-iterating and don’t stop. Even if you’re not progressing, in the end you’re learning.

## Concluding Note

Thanks for reading this post and hope you better understand one of the many possible options when planning a project. This is my personal method, tested in smaller projects so it’s relatively straightforward. If you want you can leave feedback for improvement in the comment section or you can check the Villain Detector progress in its repository [here](https://gitlab.com/trunkwillo/villain-detector). As for me, I’ve got 30+ tabs open of docs, wikis and articles for this project survey that must be skimmed over so wish me luck 😁!
