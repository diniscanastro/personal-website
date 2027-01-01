---
title: "Secret “Secret Santa”"
date: 2021-12-23T16:46:00+00:00
summary: "Automating the family Secret Santa draw in a speed-run hackathon."
description: "Automating the family Secret Santa draw in a speed-run hackathon."
categories: ["small-projects"]
tags: []
showTags: true
readTime: true
---

## Motivation

In my family we have a tradition of making a secret Santa every year like many others do but ours has a twist: the gift needs to be handmade. The gifts range from hand crafted art instalments to drawings and some less palpable like a recorded or live sketch.

Well, my craft is not the best one to give amazingly shiny gifts so might as well do what programmers do best and automate some stuff that most of the times had no need to whatsoever. Due to the restrictions in the last year due to COVID, the gift exchange was held in a Zoom call and instead of having a specific person to gift, we had to provide a gift for the whole family. Too keep a bit of the tradition in such a different type of ceremony, I left the gift for the last day and had to improvise an hackathon to finish it. Let’s call it “Christmas gift any%” speed run hackathon.

## Plan

The goal was to build a secret Santa. The usual way to do it is to make a small afternoon tea some weeks prior to Christmas and everyone takes a paper out of a basket with the name of the gift recipient.

Believe it or not, people cheated in this draw. Either with great sleight of hand or some negotiation among other family members they end up exchanging their recipients. When you have this many constraints to build a gift, some people use the whole year to plan out a “multi-person” gift. A gift idea that can be targeted at multiple people and they really need one of those persons to be the one they draw. Well, this is a completely innocent cheat that usually even results in better gifts since they were more carefully planned but like the “nerds” we are, we got to spoil the fun.

Enter Secret “Secret Santa” where we use the power of a computer pseudo-random algorithm to make a safer draw for everyone \*crowd cheers in the background\*.

To add to the challenge, awe have less than 2 hours to complete it so we better hurry putting on our coding hat… What? You don’t have a coding hat?

## Implementation

Let’s start off simple so we don’t run out of time without a working system and iterate over it to add complexity. We first need a way to input the participants, shuffle them and a transportation method to deliver them.

All pretty simple problems. A simple file containing all the participants names will be our input and I know from a previous work that python supports a simple email library. After 30 minutes we have a simple program that grabs names and emails from a text file, shuffles them and delivers an email with the recipient. The email credentials are also described in a separate file so we can easily exclude it from git.

```text
Name1/email1@email.com
Name2/email2@email.com
...
```

It is then a simple python 3 program that we run, no need for more complications.

## Taking it to the next level AKA complicate stuff

Well, the system works great so far excluding two things:

- I still have 1:30h.
- I like to complicate.

Usually (more or less every year) we have someone who forgets who their recipient was and looses the paper. I decided to try my hand at fixing this issue but at the same time I cannot have access to what the computer decided. How do you fix this? By using a hashing function (such as MD5) that cannot be reversed nor “theoretically” collide (different original values for the same final hashed value). This also brings the advantage of working as proof I didn’t tampered with the results of the draw.

The idea is to hash each pair (sender, receiver) and store it in a file for all prosperity. Theoretically this prevents a person from knowing the draw without brute forcing the pairs one by one.

This isn’t the perfect solution of course and I’m sure the security wizards will have their senses tingling in alert but at the time, in the time frame given, it was the best I could think of. Feel free to comment out what you would have done in this situation as I’m sure there are way better alternatives that could have been done as quickly.

The rest of the time was used to quickly test with a small sample of people and think of a way to present it without needing to show code which is an art on itself. One which I still don’t master but I can see it as an important skill to have. There’s a great expression in Portuguese: “Como um burro a olhar para um palácio” which roughly translates to “Like a donkey staring at a palace”. It means if we do not understand the subject, we won’t be able to understand the pitch and it is the speaker’s job to understand its audience and prepare for it. There’s a great series on [YouTube by Wired called “5 Levels”](https://www.youtube.com/playlist?list=PLibNZv5Zd0dyCoQ6f4pdXUFnpAIlKgm3N) where you can easily understand it and you might even learn something new in the process.

The repository can be seen [here](https://gitlab.com/trunkwillo/secret-secret-santa).

## Letter from the author

I’ll finish off by wishing everyone a merry Christmas and a wonderful new year. It’s been a harsh couple of pandemic years but we got to keep it together. If not for ourselves, for the people around us and there’s a whole world outside that might need you at some point. I’m sure you’ve heard this everywhere but better times will arrive and now more than ever we need to remind ourselves why we do what we do and/or create new reasons to do it. Cheers and until next year! (had to make this joke, sorry)
