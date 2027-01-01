---
title: "Your first blockchain"
date: 2023-02-27T18:14:38+00:00
summary: "Coding a simple blockchain in Python, from hash functions to validating the chain."
description: "Coding a simple blockchain in Python, from hash functions to validating the chain."
categories: ["your-first"]
tags: ["blockchain", "hash functions", "python"]
showTags: true
readTime: true
---

![](firstblockchain.png)

Much is said about blockchains in today’s age. Usually accompanying fancy terms such as Web 3.0, Cryptocurrency or NFTs. It is true that blockchains are the founding block that enables all of the above tech to work as it does and much more of other less known use cases but at its core they are pretty simple? Don’t believe me? Lets code your first blockchain in about 15 minutes shall we?

### Blockchains in a nutshell

In its simplest case a blockchain is a sequence, array, vector, whatever your language of choice calls it but each node will invalidate that all the previous ones can be changed. They can be changed but a simple pass shall quickly tell you those values have been tampered with. The way it is done is by using an hash function (will write in more detail about it in the next section). The process of hashing the information we intend to be saved plus the previous hash will make sure all the previous values will be safeguarded as a change in the values will require a cascade of changing all the other nodes.

![](blockchain_diagram.jpg)

“But Dinis, if you can change one value, what stops you from changing all of them and keep the blockchain integrity?” you may ask and rightly so. The more known blockchain projects (cough cough bitcoin cough cough) are kept distributed which means everyone node in the network is being updated at the same time and validating whether the thread is being kept properly. Then an issue arises with synchronising this hashing since you don’t really save one transaction per block and that’s when 51% attacks are a possibility but if we start going deep in the security rabbit-hole we’ll get out of the scope of this post. You may read about the 51% attack in [here](https://www.investopedia.com/terms/1/51-attack.asp) if you wish to and I highly recommend you do.

With that said, in our code, we’ll start with a “block” class which will used as the basic unit in our blockchain.

```python
class Block:
    def __init__(self, data, prev_hash):
        self.data = data
        self.prev_hash = prev_hash
```

### Hash function

Hash functions are the base of the blockchain. If you already know what an hash function is and which ones are the most popular, feel free to skip this whole section, otherwise, let’s dive into it.

Hash functions are widely used, if you ever used an hash map (dictionary in Python) you used an hash function. To put it simply, hash functions are a way to turn data into a fixed size comparable value. The original data can either be of fixed length or variable depending on the hash function. In this particular scenario we are interested in what’s called a cryptographic hash function which adds some new concerns to our hashing with them being:

- 2 different inputs cannot share the same output. This is called a collision. It’s impossible to fully mitigate
- It should be difficult (damn near impossible) to guess the input having the output.
- Still related with the above point. It should be hard to understand the pattern on the output as to prevent the above to happen.

The objective of this concerns is to protect the original data since the usual goal of having an hash is to prevent the input to be induced by having access to the output.

#### Building a simple hash function

Let’s use an example to better show you and we’ll evaluate it against the above bullet points as exercising them should be a better way to understand them.

All values in a computer are bits and bits are a numerical value. So we should be able to convert everything into a number using for example the ASCII values of each character. Now we run into another issue, the number can be either too small or too large so we need a way to fix its size so if we define a size of 4 decimal numbers (0 to 9) as an example, it means our hashes will always need to be between 0000 and 9999. We can actually achieve this by using the modulo operator (% in python and most languages) and \*ta-da\* we have an hash function. This roughly translates to the following code

```python
def hashValue(s: str, size: int = 4) -> str:
        # Calculate the sum of all the ASCII values
        total = 0
        for c in s:
            total += ord(c)

        # Limit to the expected size
        hash_value = str(total % (10 ** size))

        # Add padding if needed
        for i in range(0, size - len(hash_value)):
            hash_value = "0" + hash_value

        return hash_value
```

#### Testing the hash function

Now the important question. Is it a cryptographic hash function? We should be able to quick test at least the first and third principle.

```python
result = SimpleHashFunction.hashValue("Hello World!", size = 4)

print("Testing for collisions")
test_string = "Hello Wrold!"
if (SimpleHashFunction.hashValue(test_string) == result):
    print("First principle not verified")

print("Testing for output pattern")
test_string = "Hello World!1"
if (int(SimpleHashFunction.hashValue(test_string)) == int(result) + ord('1')):
    print("Third principle not verified")
```

By showing easy scenarios where the hashing clearly violates the principles. In fact, the reason we do not violate (at least I don’t see how) the second principle is because we are so prone for collisions, there would be plenty of inputs that would allow us to reach the same hash. Lets imagine a scenario where the user has partially got hold of the original data, by using a bad hashing algorithm, it would widely reduce the possible combinations and make a brute force attack possible (brute force attack involves testing all the possibilities until you reach the desired outcome).

This simple function only works as an example of how hard it is to design a new hashing function. Not to say that there isn’t a possibility to create a new method and if you’re keen to do it, by all means go ahead but for the rest of us who only need to use it there’s plenty of good and complex hash functions readily available. A quick google search tells me in blockchains, SHA-256 is the most used. You might see MD5 sums being mentioned a lot and that’s also one of the most used hashing functions regularly for comparing large quantities of data or file integrity.

With the hash function established our updated block class now looks like this:

```python
class Block:
    def __init__(self, data, prev_hash):
        self.timestamp = datetime.now().strftime("%d/%m/%Y %H:%M:%S")
        self.data = data
        self.hash = Block.hashValue(self.timestamp, data, prev_hash)
        

    @staticmethod
    def hashValue(timestamp, data, prev_hash):
        if prev_hash:
            return hashlib.sha256((str(timestamp) + str(data) + str(prev_hash)).encode("utf-8")).hexdigest()
        else:
            return hashlib.sha256((str(timestamp) + str(data)).encode("utf-8")).hexdigest()
```

You may notice we use a static method there because we want to share the hashing method with outside classes not related to the specific block object itself. A quick remark is that hashlib returns an object supporting a bunch of other operations such as allowing for different ways to represent the hash, add or modify the content generating the hash, etc… but we always compare with the same representation (hexadecimal) and we do not support modifying so hence why we don’t store the whole object. I also added a timestamp which is part of the hash and cannot be defined since it includes the node’s creation time. As all things, if you want to be really nit-picky, it is not a perfect solution but it increases the number of hurdles an attacker would need to jump over to tamper with our data.

### Operations

For our operations we’ll establish we can have 3 core ones:

1. Add a node
2. Get a node
3. Validate the integrity of the blockchain

You may notice we have no way to remove nodes since the goal is that once we wrote to the blockchain, we cannot alter its history. We could easily implement methods to remove the last since it wouldn’t require to re-write more than one block but for demonstration reasons this should suffice.

The core of the blockchain would only require a way to store nodes so we start our class pretty simple.

```python
class Blockchain:
    def __init__(self):
        self.blocks = []
```

#### Add a node

For the add a node we only need to be careful with the first iteration since we are not dependant on any previous data. The code would be as follows:

```python
def addNode(self, data) -> None:
        if len(self.blocks) == 0:
            self.blocks.append(Block(data, ""))
        else:
            self.blocks.append(Block(data, self.blocks[-1].hash))
```

#### Get a node

This is no doubt the simplest one when working with a list in Python as it is a simple return. I added a verification which is not a hard requirement. This method can be a bit more difficult if we use a different data structure such as a linked list or a distributed blockchain where each host doesn’t really need to have the whole blockchain at all times but can retrieve it if required.

```python
    def getNode(self, index: int) -> Block:
        if index >= len(self.blocks):
            return None
        return self.blocks[index]
```

#### Verify chain

This is more-or-less what makes a blockchain a blockchain. The method to evaluate whether the data was tampered with.

```python
def validateBlockchain(self) -> bool:
        if len(self.blocks) == 0: # Empty blockchains are valid
            return True
        
        for i in range(0, len(self.blocks)):
            if i == 0: # First case is a special one
                if Block.hashValue(self.blocks[i].timestamp, self.blocks[i].data, "") != self.blocks[i].hash:
                    return False
            else:
                if Block.hashValue(self.blocks[i].timestamp, self.blocks[i].data, self.blocks[i-1].hash) != self.blocks[i].hash:
                    print(i)
                    return False
        return True
```

We basically do the whole process of hashing all over again and verify it against the existing values.

## Conclusion

Hope this was enough to demystify what a blockchain truly is. Sorry if you were expecting some sort of cryptocurrency or NFT tips but I’m not a big advocate nor expert in those (at least not enough to write about it) and hopefully, by understanding better what the tech actually, who knows, you might be the next big entrepreneur and use it for something that nobody else never really taught about just like the Bitcoin creator did back in the day. As always the code will be available in my personal repository [here](https://gitlab.com/trunkwillo/blogposts/-/tree/main/SimpleBlockChain) and feel free to add, suggest or even correct if you find something wrong or that can be done better/simpler. Thank you for reading!
