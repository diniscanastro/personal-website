---
title: "Villain Detector 01 – Metadata Retriever"
date: 2021-10-24T22:38:47+01:00
summary: "Getting a movie's cast list from an API."
description: "Getting a movie's cast list from an API."
categories: ["villain-detector"]
tags: ["rest-api"]
showTags: true
readTime: true
aliases: ["/2021/10/24/villain-detector-metadata-retriever/"] # old WordPress address
---

![](post_cover1.png)

## Overview

The first block and arguably the simplest is the API access. I decided to include it due to the practice nature of this project as this step could be bypassed by introducing this type of data manually. We are not talking about huge amounts of data that a human couldn’t process but this way we automatize more work.

## Picking an API

There’s a name that always comes up when we are talking about movie info: IMDb. As expected of a company with “Db” on its name, there’s an API available yet, less expected, it doesn’t seem that liberal with making it available to the general public. By searching alternatives on shady looking websites I came up on [TMDb](https://www.themoviedb.org/) meaning “The Movie Database”. The name is pretty self-explanatory.

Note on API usage: As general rule, API’s ask you to create an account to generate an API key but don’t be scared. This API key eases the requests moderation process as there are a finite amount of requests any server can complete in a time interval. Some API providers even limit the amount of requests you can do depending on the plan you pick. Free plans are usually the most restricted to prevent abuse or DoS (denial of service) attacks. When creating an account you accept their terms of service to hold you accountable on the usage of their API service.

## Finding the movie

First stop before you create an account, the API documentation. In our case it can be found [here](https://developers.themoviedb.org/3/getting-started/introduction). We need to see if this API is capable of providing us with the information we need. We intend to provide it with a movie name and return the cast of the movie. To do so, with a quick overview of the documentation, we see we’ll need to do two calls. First one will use the movie string to get the TMDb’s specific movie ID.

```text
http://api.themoviedb.org/3/search/movie?query=ingloriousbasterds&api_key=[redacted]
```

If you try the above request using your own API key (never share API keys, even in your repository) you can see the result is a list containing many movies that may share some similarity to the introduced query. In our case we are looking for Tarantino’s “Inglorious Basterds” released in 2009 and it ain’t even the first result. It won’t do. We need to better filter which movie we are looking for. By looking at the request documentation (available [here](https://developers.themoviedb.org/3/search/search-movies)) we notice it is possible to specify a year. It would be possible to filter using the director as an example but we don’t want to increase the complexity too much in the first iteration. Less complexity, less errors, less time to develop the module and find new problems to solve 😁.   
For peace of mind reasons, since this API features a popularity field, we’ll use it to pick the top rated movie in case there are multiple movies returned on that same year.

```python {hl_lines=[4,5]}
api_url = "http://api.themoviedb.org/3/search/movie?query={}&year={}&api_key={}".format(movie, year, token)
movie_list = requests.get(api_url).json()["results"]
if len(movie_list) >= 1:
    most_popular = max(range(len(movie_list)), key=lambda index: int(movie_list[index]["popularity"]))
    movie_id = movie_list[most_popular]["id"]
```

The lambda expression highlighted is a quick bit to use lambdas on the max Python’s method. This way you don’t need to put for loops and it’s a great exercise to introduce lambdas in your code.

We’ll leave the option open to manually introduce a movie ID to return the case if we want to skip this step. Added in the TODO list a user interface (most likely input in the terminal) to pick the exact movie from the search results instead of depending on the popularity.

## Getting the cast

We now have the movie\_id so to get the cast it’s more or less the same procedure request-wise. We use the provided documentation (available [here](https://developers.themoviedb.org/3/movies/get-movie-credits)) to get the whole credits (those letters at the end of the movie that people only stay in the room to check if there are secret scenes afterwards in superhero movies) including the staff. Fortunately there is a field in the response called “known\_for\_department” where it’s identified the person’s contribution to the movie.

```python {hl_lines=[3]}
api_url = "http://api.themoviedb.org/3//movie/{}/credits?api_key={}".format(id, token)
cast_list = requests.get(api_url).json()["cast"]
return [actor["name"] for actor in cast_list if actor["known_for_department"] == "Acting"]
```

Once again, the highlighted code is an example of a list comprehension. List comprehensions are Python’s simple way to transform a list into a new one with a simple syntax. Personally, I find them similar to simple SQL statements due to the fact that they almost create a grammatically correct sentence.

```python
newlist = [expression for item in iterable if condition == True]
```

The above snippet is extracted from [w3schools.com](https://www.w3schools.com/python/python_lists_comprehension.asp).

## Concluding note

In this brief module we talk about REST API’s and how to work with them using Python’s requests module while briefly mentioning lambda and list comprehensions. The current state of the project at the time of writing this post can be found [here](https://gitlab.com/trunkwillo/who-is-that/-/commit/ab269a123b2cb416860cc1e844902c8d55473798). Haven’t coded in a few weeks and I missed this feeling. Hope you’re having an wonderful week and feel free to contact me with any doubt either through my e-mail or the comments 💓.
