---
title: "Villain Detector 04 – Face Recognition Part 2"
date: 2021-12-17T17:13:32+00:00
summary: "Building and training a siamese neural network for face recognition."
description: "Building and training a siamese neural network for face recognition."
categories: ["villain-detector"]
tags: ["deep-learning"]
showTags: true
readTime: true
aliases: ["/2021/12/17/villain-detector-04-face-recognition-part-2/"] # old WordPress address
---

![](face_recognition2.jpg)

## Preface

Hey there. This post took a bit to write because last weeks were a bit rocky, from a much needed vacation in Barcelona to technical tests and job interviews. Using a naive implementation of a priority list, my scheduler (in this case, my organization) isn’t the best and the process (project) got [starved](https://en.m.wikipedia.org/wiki/Starvation_(computer_science)) of resources (work time). There could have been more catastrophic end results of this other than the 3 people who may read this post not having it 2 weeks earlier. Still I’m sorry for that and want you to know that I enjoy writing this and I do everything to make the time of all of you three that do read this worthwhile 😁.

## SNN Definition

Our SNN isn’t too far from what is usual and/or recommended for our use case. Even though the literature and Stack Overflow posts are reduced in quantity requiring a bit of a more deep diving at the end it’s still a single CNN being stitched together to compare it’s outputs. To better understand the concept, lets split the SNN in 3 phases illustrated in the below diagram.

![Simplistic look at a CNN Architecture](snn-1.png "Simplistic look at a CNN Architecture")

All the blocks are interchangeable, you don’t need to use a CNN but some way to generate embeddings. You can use alternative distance functions for the embeddings and the activation can also be something else other than a sigmoid.

## CNN, the simple way

If you ever glimpsed (or really studied) how a Convolutional Neural Network works you might have seen this image:

![Hierarchical Feature Representation on a CNN )](hierarchical_features.png "Hierarchical Feature Representation on a CNN (source: [Nvidia](https://developer.nvidia.com/blog/deep-learning-nutshell-core-concepts/))")

It is no doubt a great way to exemplify how Convolution layers activation works even though some may be more or less exaggerated in how cleanly those features are extracted depending on the used model and they also require more or less big datasets depending on the task. Unfortunately faces are filled with small details that even us humans sometimes have trouble grasping quickly (ever had that feeling that twins you’ve known for awhile aren’t that similar yet new ones you meet aren’t that easy to distinguish?) and this means the more data we can gather to extract facial features from the better. Well, this is an old classic example of both a gift and a curse as Hollywood exaggeratedly likes to use. It is tough to train a good facial recognition network but at the same time, faces are faces and recognizing me or Leonardo DiCaprio shouldn’t be that different 🙃.

This technique is often referred as “Transfer Learning” and I highly recommend you to read some experiments used where models trained on specific datasets are capable of amazing results in other apparently non-related ones sometimes unchanged or with minimal train on the new task.

So, for our CNN we “borrowed” our first layers to be the VGG19 model with Imagenet weights. I won’t get in much detail on what both VGG19 and Imagenet are as a quick search will quickly enlighten you better than I could. What you do need to know is that it is a rather deep model that would take a bit of time to train especially with the dataset size they use.

```python
def build_siamese_model(self, inputShape, embeddingDim = 64, fineTune = False):
    inputs = tf.keras.layers.Input(inputShape)
        
    # Base being the VGG19 with pre-trained weights
    base_model = tf.keras.applications.vgg19.VGG19(input_shape = inputShape, include_top=False, weights='imagenet')

    # Fine tune phase where we can pick the last % of layers to be updated with our new training data.
    if fineTune == False:
        base_model.trainable=False
    else:
        base_model.trainable = True
        # Fine-tune from this layer onwards
        fine_tune_at = len(base_model.layers) - int(len(base_model.layers)*.10)
        for layer in base_model.layers[:fine_tune_at]:
            layer.trainable = False

    x = base_model(inputs)

    x=tf.keras.layers.GlobalAveragePooling2D()(x)
    outputs=tf.keras.layers.Dense(embeddingDim)(x)
    model = tf.keras.Model(inputs, outputs)
```

The resulting output of this network is a fully connected layer which is usually referred as the embeddings. At this stage we basically turn images in a sequence of numbers we can more easily use to compare.

## Comparing

Now that we have the CNN out of the way we still need the “comparing” part. To do so, we must run 2 inputs through the same CNN separately and then calculate how different they are (or similar if you are a “half filled cup” type of person). We use the euclidean distance which if you studied basic maths would know as “the distance” formula since it is particularly useful when trying to find the distance between 2 points in a plot (the plot you’re most likely used to is a representation of the coincidently called euclidean space). You might have seen it in the following shape:

![Euclidean distance for 2 values](simple_euclidean.png "Euclidean distance for 2 values")

The formula can be extended to any amount of features looking like this:

![Euclidean distance for any number of features](advanced_euclidean.png "Euclidean distance for any number of features")

In code it translates roughly to something likes the following with minor tweaks for simplicity:

```python
# compute the sum of squared distances between the vectors
sumSquared = keras.sum(k.square(featsA - featsB), axis=1, keepdims=True)

# return the euclidean distance between the vectors (special case for when the distance is 0 to use a really small value near 0)
return keras.sqrt(keras.maximum(sumSquared, keras.epsilon()))
```

After we need to transfer this value to fit between 1 and 0 (identical to very different) using a single node with a sigmoid function and define contrastive loss as the loss function to train our model (information on loss functions in the previous post).

```python
# Building the SNN structure
imgA = Input(shape= IMG_SHAPE)
imgB = Input(shape= IMG_SHAPE)
featureExtractor = self.build_siamese_model(IMG_SHAPE)
featsA = featureExtractor(imgA)
featsB = featureExtractor(imgB)

distance = Lambda(self.euclidean_distance)([featsA, featsB])
outputs = Dense(1, activation="sigmoid")(distance)
model = Model(inputs=[imgA, imgB], outputs=outputs)

opt = tf.keras.optimizers.Adam(lr=0.001)
model.compile(loss = self.contrastive_loss, optimizer = opt, metrics=["accuracy"])
```

## Results

After all this talk and mumbo jumbo, a single question remains: does it work? There are 2 ways to test our model that we introduced. We can either use 2 pictures and return its similarity or we can already implement the way we’ll use for our final system where we compare with all the existing pictures used to train the model. The first method is the simpler and from a quick test on a few examples we have some errors.

![High similarity example](teste1.png "High similarity example")

![Low similarity example](teste3.png "Low similarity example")

In our case we have the luxury of being able to compare with multiple photos of the same actor where changes can be similar to the ones in the movie (beard, glasses, hair dye, etc…) and by feeding an image we return a label. This results are still early impressions and the post is getting long. Due to the nature of our project, we should be able to get a better idea if we keep moving forward in our plan instead of spending precious time on specific validation that won’t cover our specific use case anyway.

## Final Remarks

We are finally getting to the nitty-gritty of the project. Next step will see us work on the sliding window to detect the actors in the scenes. We’ll have a lot more exploratory work on the field of optimisation which should be good fun. Won’t extend furthermore so I’ll just drop the [current status](https://gitlab.com/trunkwillo/villain-detector/-/commit/689782778f5c12e34a87221ecd28b19ca128dbfd) of the project at the time of writing if you wish to follow step by step. Thanks for reading and hope to see you next time.

## References

Adrian Rosebrock from PyImageSearch.com: [https://www.pyimagesearch.com/2021/01/18/contrastive-loss-for-siamese-networks-with-keras-and-tensorflow/](https://www.pyimagesearch.com/2021/01/18/contrastive-loss-for-siamese-networks-with-keras-and-tensorflow/)

Renu Khandelwal on Medium: [https://medium.com/swlh/siamese-network-for-facial-recognition-5bd33be9e381](https://medium.com/swlh/siamese-network-for-facial-recognition-5bd33be9e381)
