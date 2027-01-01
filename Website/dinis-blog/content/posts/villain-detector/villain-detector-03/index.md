---
title: "Villain Detector 03 – Face Recognition Part 1"
date: 2021-11-15T16:24:32+00:00
summary: "Preparing the data for a siamese neural network."
description: "Preparing the data for a siamese neural network."
categories: ["villain-detector"]
tags: ["data-processing", "etl"]
showTags: true
readTime: true
aliases: ["/2021/11/15/villain-detector-03-face-recognition-part-1/"] # old WordPress address
---

![](post_cover4.png)

Hey there. Welcome to the first major block in our project and as any other major block worth the “major” adjective it will require to be split into parts. I’m confident 2 should suffice. This first part will be focused on prepping the data (in our case, the photos) to train our model as well as some initial foundations on how and why will we use a Siamese Neural Network (SNN).

## Game plan

> “A machine learning model is only as good as the data it is fed”

In machine learning, data is the core. Data will influence what algorithm you should use, how to fine tune it and most importantly, the quality of the results it provides. Data’s main characteristics we should look out for are its quality and its quantity.

Quality usually depends on the source of its collection. In our case we use an automatic crawler so often we can see images collected that do not represent the person we were aiming for. There can also be poor resolution images, poorly cropped or containing several different people (both tackled in the previous module) and much more. Depending on the amount of data you can do a quick pre-analysis to try to foresight problems that may occur when applying your model and mitigate them.

The other side of the spectrum is the quantity. The “ad aeternum” problem in Machine Learning and the reason a large quantity of data is collected and stored nowadays with no apparent goal yet. Just store it and one day it might be useful. Truth is, for most cases, “the more \[data\] the merrier” but there are algorithms that allow you to work with lesser quantities of data or techniques to increase the amount of data you’re working with.

Facial recognition is one of those problems where there isn’t large amounts of data available for each class. More traditional methods such as Convolutional Neural Networks would require people to take hundreds of pictures to train a network to recognize them. It would be impractical to use facial recognition as a viable system and truth is, \*tinfoil hats on\* if Big Brother is able to do it so should we! \*tinfoil hats off\* (jokes aside, this reference is from the book 1984 from George Orwell, amazing book that I highly recommend reading). Those networks are also not great at identifying changes, so let’s say you decided to dye your hair pink, it might not be able to recognize you any more.

Enter Siamese Networks. This type of networks can tackle problems such as Facial Recognition or Signature Verification by, instead of classifying which class its input belongs to, it gives you a similarity rate between two inputs of the same type. You won’t be able to answer who someone is by looking at a picture but you’ll be able to know from an existing database of pictures, who is the most similar person (hopefully meaning they are the same 🤞). This type of network uses 2 traditional Neural Networks that share the exact same weights to get the final layers activation values (called embedding). It then uses those embeddings as features to compare the distance between both inputs (pictures in this case). The closest the values are, the more similar.

## The cycle begins

We are getting the “cart before the horses” though and before we can implement that awesome SNN we need to get our data ready. To do this, we must pre-process our data and transform it in a way that allows us to feed it to our model. The developments so far are what we usually call ETL (standing for **E**xtract **T**ransform **L**oad). Think of it as processing your raw materials to fit properly in the machine.

We already extracted the data in our last module and started the transformation phase so now we need to conclude the transformation and load it to our Siamese Neural Network. At its core a SNN is a Convolutional Neural (CNN) Network so we can take advantage of the existing literature and techniques used for them which is widely more vast as it is a older, more established algorithm.

It’s important to always keep in mind while developing that you might need to come back to this part as this is the start of our “Machine Learning Project Lifecycle” so keep your code clean and modular. You might need to do changes after training the model. Depending on the results, some steps may be changed or new steps added to further improve the final result.

![Machine Learning Project Lifecycle](machine-learning-lifecycle_211115_173222.jpg "Machine Learning Project Lifecycle")

At its core, the goal is to obtain the best results possible. To do this we may better prepare our data, pick better models and structures and fine tune their hyper-parameters. This optimization can usually be solved by a mix of brute force and intuition to lower our tries. This intuition comes from knowledge and experience that you’ll be able to acquire as the cycle repeats itself or different projects in fact share similarities. When we start to automate this cycle, we get to an area known as MLOps (Machine Learning Operations).

## “The future is now, old man”

This is just a side note that has nothing to do with the project, so you can skip this block if you’re in a hurry. Nowadays, problems that are more “traditional” to be processed by machine learning algorithms already have easier (and cheaper) ways to be worked on by using automatic tools to brute force the cycle and pick the best one. Tools such as Amazon’s [SageMaker](https://aws.amazon.com/pt/sagemaker/), Google’s [Vertex](https://cloud.google.com/vertex-ai) or Microsoft’s [Azure Machine Learning](https://azure.microsoft.com/pt-pt/services/machine-learning/#product-overview) ease the process of developing a ML model. In the future, expect less ML job offers in the market. You don’t need to be afraid or disappointed with such tools and from my personal point of view, there are always 2 options that are not mutually exclusive: you need to be capable of working on multiple areas and/or you can be better than the machine in a certain area. Both result in you generating more value than the automatic tool is capable of. In the Machine Learning area, there is still research on algorithms to be conducted, models that can’t be automated and a whole world of creative applications for them. Until the Skynet is completed, there will always be work to be done.

## SNN’s favourite dish

From my research, you have 2 main types of data structure to be fed according to the loss function you wish to use. Remember that Siamese networks find similarity between 2 inputs.

**Triplet Loss**: Loss function where an anchor is compared to a positive and a negative input. The goal is to minimize the distance between the anchor and positive case while maximizing the distance between the anchor and the negative case. You’ll feed the data in a tuple format always containing the 3 images in our case. A particularity some authors mention is to have the negative image a visually similar one to prepare the model to answer harder comparisons.

![Triplet Loss Input](triplet-loss_211115_214822-1.jpg "Triplet Loss Input")

**Contrastive Loss**: Is a loss function that uses a label to determine whether 2 examples should be more distant or less. By looking at the embeddings generated by 2 inputs, it learns that when the label is positive (“1”) it should have low euclidean distance while negative (“0”) should have a large euclidean distance.

![Contrastive Loss Input](contrastive-loss_211115_215709-1.jpg "Contrastive Loss Input")

We opted to use Contrastive Loss in our case. It’s simpler to implement and doesn’t rely on having good triplet selections.

## Road ahead

Next chapter we’ll start developing the SNN and explaining step by step as it is easier to understand the full picture. Truth is at the time of writing this, I’ve already developed most of it as the first draft had some issues and I had to restart on a clean slate to make it more clean, organized and functional. You may check the progress in the [repository](https://gitlab.com/trunkwillo/villain-detector) or wait for the post but I’m not going to waste the reader’s time with issues unless I find them to be common enough to be worth a remark. As always, hope you enjoyed, stay safe and see you in the next post!

## References

[“Convolutional Neural Networks Course”](https://www.coursera.org/learn/convolutional-neural-networks) by DeepLearning.AI (Week 4 to be precise)  
[“A friendly introduction to Siamese Net](https://towardsdatascience.com/a-friendly-introduction-to-siamese-networks-85ab17522942)works” by Sean Benhur J.  
[“Image similarity using Triplet Loss”](https://towardsdatascience.com/image-similarity-using-triplet-loss-3744c0f67973) by [Shibsankar Das](https://medium.com/@shibsankar?source=post_page-----3744c0f67973-----------------------------------)  
[“Advantages of using a triplet loss function over a contrastive loss”](https://www.quora.com/What-are-the-advantages-of-using-a-triplet-loss-function-over-a-contrastive-loss-How-would-you-decide-which-to-use) by Mehrdad Yazdani
