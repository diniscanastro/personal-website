---
title: "Villain Detector 02 – Image Crawler"
date: 2021-10-27T21:20:01+01:00
summary: "Collecting and cleaning images of each cast member to train the face recognition."
description: "Collecting and cleaning images of each cast member to train the face recognition."
categories: ["villain-detector"]
tags: []
showTags: true
readTime: true
aliases: ["/2021/10/27/villain-detector-image-crawler/"] # old WordPress address
---

![](post_cover2.png)

## Overview

In today’s module we will try to get images from the internet to train our face recognition. We start with the cast list and we intend to get a certain number of images for each actor/actress. Worth noting since we plan on using a siamese network we do not require a huge amount of images yet they need to be quality ones. Spoiler alert: They may not always be. By using a crawler we can use some of the most known search engines to ease our task of getting images for our dataset.

## Generating a dataset

From our technical survey we listed multiple options of existing modules that would download those images. As the common saying goes “don’t reinvent the wheel”, we intended to use one of those modules to spare us some of that work. I usually prefer using modules available in PyPI (Python Package Index, the one used by default by pip) since it’s easier to install and manage the modules and their dependencies as well as creating virtual environments or freeze the modules versions. Unfortunately not everything goes according to the initial survey as we will discuss in the following paragraph.

## “All part of the plan I just made up”

Since the survey is a quick investigation on what we will require and what we have available before embarking on a new project it is not always the final plan. In this case the first module we considered, [google-images-download](https://github.com/hardikvasa/google-images-download), used google images to download images. Unfortunately it wasn’t able to retrieve any image and after a small investigation it seems the module no longer works as google deprecated an API the module used. In the same post a user suggests using [bing-image-downloader](https://pypi.org/project/bing-image-downloader/) which unfortunately after testing was returning poor query results.

![What we want](image_3-edited.jpg "What we want")

![What we get](quote.jpg "What we get")

A quick dive in the bing-image-downloader github issues and other user recently faced the same problem. The example of “Cristoph Waltz”, if you search him in Bing Images you get a ton of great pictures of him while retrieving 10 images using the module would get us a bunch of images containing his quotes. When we are working with such low amounts of images, due to the way Siamese Network’s Triplet Loss works (more on this on a later post when we work on the face recognition). Since the issue was recently reported we decided to try older versions of the module and thankfully a older version does retrieve better results. In pip you can install older versions by using the “==” operator.

```bash
pip install bing-image-downloader==1.0.4
```

Notice: PyPI’s API is currently disabled due to being heavily loaded. This was a concern raised in the [last post](/2021/10/24/villain-detector-01/) when we talked about API’s and apparently they are having trouble. The way to circumvent this is to use the website to search for modules: [pypi.org](https://pypi.org/).

Something that is also common is having group photos or stitched photos with multiple persons. It made us grow wary of the results and as such we intend to implement further verification tools.

## Using a ruler to build rulers

Have you ever wondered what would happen if all the clocks in the world broke down at the same time? How would you set a new clock right? The same thing happens with rulers, how will you define what a meter is without any ruler near you? Using the same analogy, to build our verification tool we will use a pre-trained face detection cascade classifier from the very well known and very powerful OpenCV module. There are multiple available weights for various types of recognition from the [official opencv repository](https://github.com/opencv/opencv/tree/master/data/haarcascades). From detecting eyes, license plates or full bodies, this networks are trained to detect a specific feature on images using a rolling window. If we detect more than 1 face in the image we remove it and redownload. Due to the way the library is implemented, unfortunately we need to re-download images yet we will leave this method like it is so in the future is quicker introducing a crawler made by us to allow more flexibility.

```python {hl_lines=[6]}
face_cascade = cv2.CascadeClassifier('assets/haarcascade_frontalface_default.xml')
image_paths = glob.glob("dataset_cache/" + folder_name + "/*")
for i in image_paths:
    img = cv2.imread(i)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    faces = face_cascade.detectMultiScale(gray, 1.3, 5)
    if len(faces) != 1:
        os.remove(i)
```

Note the parameters on the highlited line (detectMultiScale) need to be tweaked for better detection. Great article explaining what the parameters are [here](https://www.bogotobogo.com/python/OpenCV_Python/python_opencv3_Image_Object_Detection_Face_Detection_Haar_Cascade_Classifiers.php).

## Data processing

Since we already use OpenCV to detect faces, even though we were aiming to do this in the next module, we might as well already pre-process the data to feature the faces cropped and resized (256×256) to the same size.

```python {hl_lines=[3]}
else:
        (x, y, w, h) = faces[0] # We only have one
        cropped_image = img[y:y+h, x:x+w]
        cropped_image = cv2.resize(cropped_image, (256,256))
        cv2.imwrite(i, cropped_image)
```

Fun fact that made me loose 2 hours 😓 : On the highlighted line, you’re meant to switch the X and Y coordinates. The [article](https://towardsdatascience.com/face-detection-in-2-minutes-using-opencv-python-90f89d7c0f81) I used to write this code snippet drew rectangles around the faces that use 2 points to define the draw area. Points and matrices use different coordinate systems to stay true to the mathematical notations. More detail on this can be read in this [StackOverflow post](https://stackoverflow.com/questions/25642532/opencv-pointx-y-represent-column-row-or-row-column).

## Concluding note

In this module we explored crawling search engines to retrieve images and using OpenCV to evaluate the downloaded images to detect faces and pre-process them. We end up with images containing the actor/actress face of the same size ready to be fed to train a Siamese Network, hopefully to good results 🤞. As always, feel free to provide suggestions, tips, improvements or overall feedback through any of my channels. It has been a challenge to code and write at the same time but I’m trying to keep as informative and easy to read as possible. The commit for the work done in this post can be reviewed [here](https://gitlab.com/trunkwillo/villain-detector/-/commit/55332f89e5b5a0e398d37b1db5a2988be25b7e55).
