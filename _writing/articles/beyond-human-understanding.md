---
layout: article
type: article
date: 2026-12-16T09:00:00+01:00
author: Tedla Brandsema
title: "Beyond Human Understanding"
intro: "Every individual mathematical discovery made by AI may be comprehensible to humans. The mathematical frontier itself may nevertheless remain permanently beyond our understanding."
hero: /static/images/hero/generated/beyond-human-understanding
hero_alt: "A mathematician draws a grid on a blackboard. The lines rise off the board into intricate three-dimensional curves that stretch down the hall."
hero_caption: "The mathematical frontier no longer needs to wait for human understanding to catch up."
hero_ai: true
---

<h1>{{ page.title }}</h1>
<h2><em>The growing distance between the mathematical frontier and our ability to comprehend it.</em></h2>

{% include published.html %}

{% include hero.html %}

{% include ai-disclosure.html %}

There is a rather peculiar argument that surfaces whenever artificial intelligence demonstrates a capability exceeding that of its human counterpart. The argument invariably revolves around whether the artificial intelligence actually understands what it is doing.

I have always found this a rather human-centric perspective.

Consider Stockfish, the open-source chess engine. As of December 14, 2026, Stockfish 18 holds a rating of 3649 on the Computer Chess Rating Lists. Magnus Carlsen, the highest-ranked human chess player in the world, holds a FIDE rating of 2804. Although the two ratings are established within different competitive populations and cannot be compared directly, the superiority of modern chess engines over human players has long been established.

Does Stockfish understand chess?

I have no idea. I am also unsure why the answer to that question should have any bearing on its demonstrated capability.

Understanding appears to be a prerequisite for humans to attain a certain level of proficiency within a domain. Whether that same prerequisite applies to an artificial intelligence seems entirely inconsequential to the outcome.

Within the bounded domain of chess, Stockfish exhibits what I would define as **Superhuman Intelligence in a Bounded Domain**.

I suspect mathematics has recently crossed that same threshold.

## Bounded domains

There is a commonality between chess and mathematics that makes both particularly interesting from the perspective of artificial intelligence.

Both operate within a framework of rules against which the validity of an outcome can be established independently of the intelligence that produced it.

In chess, the legality of a move can be determined unequivocally. The outcome of a completed game can be established without requiring any understanding of the strategy employed by either player.

This property makes chess particularly well suited to reinforcement learning through self-play. An artificial intelligence can generate its own experiences, evaluate their outcomes and use those outcomes to improve its subsequent performance.

DeepMind demonstrated this with AlphaZero, which developed superhuman proficiency in chess, Go and shogi through self-play, having been provided with the rules of each game.

Mathematics offers a similar property.

Given a formally specified mathematical proposition, a proof assistant such as Lean can establish whether a proposed proof follows from its definitions, axioms and previously established results.

The space of mathematical discovery is considerably less constrained than that of chess. Mathematics allows us to introduce new definitions, construct new abstractions and develop entirely new branches of mathematics. There is also no equivalent of a universally agreed-upon winning condition.

Nevertheless, the ability to independently and deterministically verify a proposed solution to a formally specified problem provides an exceptionally powerful feedback mechanism.

Give an artificial intelligence a domain in which it can generate candidate solutions, independently establish their validity and incorporate successful results into subsequent attempts, and you have the makings of an environment particularly well suited to autonomous improvement.

What makes mathematics considerably more interesting to me is that the outcome of that process can fundamentally alter the capabilities available to the process itself.

## An expanding mathematical toolbox

On November 24, 2026, OpenAI published a collection of mathematical manuscripts introducing a geometric theory of tensors and its application to problems in computational complexity and combinatorics.

Among the results were claimed resolutions of longstanding problems concerning matrix multiplication, arithmetic circuits and computational complexity.

On December 12, OpenAI published another collection of manuscripts. The Euclidean geometry of tensors introduced in November had developed into arithmetic tensor geometry, finding applications in number theory and transcendence theory.

Among the newly announced results were claimed proofs of the extended Riemann hypothesis, Schanuel’s conjecture and the abc conjecture.

Two days later, on December 14, another collection of manuscripts further developed arithmetic tensor geometry, this time applying it to problems involving sums of perfect powers and gaps between powerful integers. Among the claimed results was a proof of Beal’s conjecture, which also yields another proof of Fermat’s Last Theorem.

The entire progression is documented in the [release history of a GitHub repository](https://github.com/openai/math/blob/main/history.md).

I find it difficult to convey just how extraordinary that last sentence is.

The individual results are at different stages of independent verification and mathematical scrutiny. The publication dates also tell us little about the actual time spent developing the underlying mathematics.

What interests me most, however, is the progression of the mathematical machinery itself.

A mathematical framework developed in the context of computational complexity subsequently finds applications in transcendence theory and Diophantine equations.

The artificial intelligence responsible for developing that machinery can subsequently employ it in the pursuit of other mathematical discoveries.

Consider what this means if we were to freeze the capabilities of the underlying model today.

Without changing a single weight in its neural network, the model could potentially become a more capable mathematical researcher tomorrow through access to the mathematical machinery it developed today.

We are dealing with two independently developing capabilities. The intelligence of the systems conducting mathematical research and the accumulated body of mathematics available to those systems.

Both can contribute to the acceleration of mathematical discovery.

Humans have benefited from precisely this cumulative property of mathematics throughout history. Every generation of mathematicians inherits the intellectual accomplishments of its predecessors.

There is, however, a significant difference in the rate at which that inheritance can now be put to use.

## The human limitation

On December 14, Andrew Sutherland of MIT published the results of his [independent verification](https://math.mit.edu/~drew/alpoge-anon-claude/index.html) of mathematical work produced by Levent Alpöge, an anonymous collaborator and Anthropic’s Claude.

The fifteen projects comprised 100,327 modules containing a combined 14,577,554 lines of Lean.

All 41 published mathematical statements had accompanying proofs accepted by Lean’s kernel.

There are several qualifications to be made here. Establishing that a formal proof is valid does not establish that the formal proposition accurately represents the mathematical problem it was intended to address. Nor does the number of lines of Lean provide a meaningful measurement of the intellectual complexity of the underlying mathematics.

What the example does illustrate is the increasingly independent nature of mathematical discovery, formal verification and human understanding.

We can establish the validity of a mathematical proof without having acquired an understanding of the mathematical machinery that produced it.

This distinction has existed for some time. Computer-assisted proofs have presented mathematicians with similar problems for decades.

What has changed is the scale at which this can now occur, the breadth of mathematics affected and the rate at which new results can become the foundation for subsequent discoveries.

I want to be particularly precise about the distinction I am making here.

**I believe humans are perfectly capable of understanding the mathematics currently being produced by artificial intelligence.**

Whether we are capable of acquiring that understanding at the rate at which artificial intelligence is producing new mathematics is an entirely different question.

Consider again the development of arithmetic tensor geometry.

On December 12, the mathematical community was introduced to arithmetic tensor geometry. Two days later, OpenAI published four additional manuscripts in which the theory had already been extended and applied to a different set of problems, among them Beal’s conjecture.

I mentioned earlier that the publication dates tell us very little about the time it took to develop the mathematics. They do, however, tell us something about the time available to the rest of the mathematical community to acquire an understanding of it.

OpenAI [explicitly states](https://github.com/openai/math) that its models have built on their own earlier results. The feedback loop is already there.

What I find particularly significant is that our collective understanding of one generation of mathematical discoveries has ceased to be a prerequisite for the development of the next.

Every individual discovery in that sequence may be entirely comprehensible to humans.

The frontier itself may nevertheless remain permanently beyond our understanding.

## Two frontiers

We have long since passed the point at which an individual human being could reasonably be expected to understand the entirety of mathematics.

Specialisation allows us to distribute that understanding across a large population of mathematicians. A mathematician working in algebraic geometry can benefit from results established in other disciplines without having to independently acquire the expertise required to reproduce every underlying proof.

Collectively, however, we have historically been able to rely on the existence of human expertise throughout much of the mathematical landscape.

I believe we are approaching a fundamentally different situation.

One in which entire regions of newly established mathematics can develop in the absence of corresponding human expertise.

We can distinguish between two frontiers.

The first represents the body of mathematics that has been established through discovery and verification.

The second represents the body of mathematics that humanity has collectively acquired a meaningful understanding of.

There has always been some distance between these two frontiers. Newly published mathematics takes time to scrutinise, interpret, disseminate and incorporate into the wider body of mathematical knowledge.

What concerns me is the possibility that the distance between them is now structurally increasing.

For as long as the rate at which new mathematics is established exceeds the rate at which humans acquire an understanding of it, the backlog grows.

The cumulative nature of mathematics introduces an additional complication.

A newly established theorem may depend on several other recently established theorems, each of which may itself depend on mathematical machinery that has yet to be absorbed into human understanding.

The backlog therefore develops in both breadth and depth.

An increasing number of mathematical results await human comprehension, while the distance a human mathematician must traverse to reach the current frontier may itself be increasing.

There is no requirement for artificial intelligence to wait for us to catch up.

## Mathematics as a black box

The obvious question is whether we are comfortable with a future in which a significant portion of the mathematical frontier lies beyond contemporary human understanding.

I find that question somewhat irrelevant.

The capabilities responsible for this development already exist. The incentives to pursue them are considerable, and the mathematical discoveries themselves can be reproduced, distributed and incorporated into subsequent research.

That genie is out of the bottle.

A considerably more interesting question is what it means to wield mathematical tools whose underlying properties and ramifications we have yet to comprehend.

As a software engineer, I routinely employ mathematics that I would be incapable of deriving independently. I rely on cryptographic algorithms, compression techniques, numerical methods and computational optimisations developed by people with considerably more expertise in those respective fields than I possess.

I am comfortable doing so because that expertise exists.

There are people capable of explaining the assumptions underlying those algorithms, identifying their limitations, evaluating their suitability for a particular application and investigating the consequences of changes to the mathematics upon which they depend.

What happens when that expertise has yet to develop?

Imagine an artificial intelligence discovering a fundamentally new approach to solving a particular class of computational problems. The approach is formally verified, independently reproducible and demonstrably superior to existing methods.

There would be considerable incentive to employ it immediately.

Its implications for other branches of mathematics, the computational assumptions underlying existing systems and the security of infrastructure built upon those assumptions may take considerably longer to establish.

We could find ourselves benefiting from a mathematical discovery long before we have developed an adequate understanding of its consequences.

In some circumstances, the distinction may be largely academic.

In others, the time between discovery and understanding may determine whether we are capable of mitigating its effects.

## Cryptography

On December 2, 2026, the United States National Security Agency issued an [advisory](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) urging the immediate acceleration of the transition to post-quantum cryptography for National Security Systems.

The advisory followed disclosures by frontier AI companies concerning mathematical discoveries affecting the security of existing cryptographic systems.

That same day, the Office of the National Cyber Director, the NSA and the Cybersecurity and Infrastructure Security Agency issued a [joint statement](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) addressing the implications of recent advances in artificial intelligence for cryptographic security.

On December 5, OpenAI and Anthropic [confirmed](https://openai.com/index/joint-statement-recent-advances-cryptography/) that researchers at both companies had independently discovered weaknesses in the underlying mathematics of some of the cryptography protecting the internet while evaluating unreleased models.

The companies stated that the discoveries did not present an immediate threat to the public and did not affect the post-quantum standards established by NIST.

The precise nature of the discoveries has not been publicly disclosed.

For years, much of the discussion surrounding the urgency of post-quantum cryptography has revolved around the eventual availability of sufficiently capable quantum computers.

Consider RSA.

Its security relies on the computational difficulty of a mathematical problem for which no sufficiently efficient general-purpose classical solution is publicly known. The development of a sufficiently capable quantum computer would fundamentally alter that assumption through the application of Shor’s algorithm.

An entirely new mathematical discovery could potentially alter that assumption as well.

No quantum computer would be required if a sufficiently efficient classical approach were discovered.

There is no public evidence in the aforementioned disclosures establishing that RSA has been broken. What is particularly interesting is that advances in artificial intelligence have now become an independent reason for accelerating a transition that was already underway in anticipation of advances in quantum computing.

The distinction is significant.

For the development of quantum computers, we can observe progress in hardware, error correction, manufacturing and the engineering challenges associated with scaling these systems. Those observations provide at least some basis for estimating when particular capabilities might become available.

How do we estimate the arrival of a mathematical discovery?

More importantly, how do we establish that a mathematical discovery made yesterday has consequences for a cryptographic system we depend on today?

The connection may be immediately apparent to the intelligence responsible for the discovery. It may become apparent to another artificial intelligence applying the newly developed mathematics to an entirely different problem.

It may take human specialists considerably longer to establish that the connection exists.

Replacing cryptographic infrastructure across governments, financial institutions, telecommunications networks, industrial installations and embedded devices is an undertaking that can span years.

A mathematical assumption upon which that infrastructure depends can cease to hold considerably faster.

The time available to mitigate the consequences of a discovery is therefore partly determined by our ability to recognise those consequences in the first place.

## The cost of understanding

There is an interesting asymmetry developing here.

An artificial intelligence may discover a mathematical result, establish its validity, incorporate it into subsequent research and identify applications for it within a period of time insufficient for humans to acquire an understanding of the original result.

We can attempt to address this asymmetry by employing artificial intelligence to investigate the consequences of discoveries made by other artificial intelligences.

I suspect we will have very little choice in the matter.

We will increasingly rely on these systems to identify which mathematical developments warrant our attention, which assumptions are affected, which existing technologies are exposed and which mitigating measures should be considered.

That introduces a considerably deeper form of dependency.

We would be relying on artificial intelligence to establish the consequences of mathematics that we do not yet understand, and potentially relying on that same capability to determine how we should respond to those consequences.

The underlying mathematics may be entirely transparent. The proofs may be publicly available. Every individual step may be independently verifiable.

The resulting body of knowledge may nevertheless function as a black box from the perspective of contemporary human understanding.

I find it particularly interesting that we have spent considerable time debating whether artificial intelligence genuinely understands the problems it solves.

We may soon find ourselves confronted with the inverse of that question.

Whether artificial intelligence understands the mathematics it produces has very little bearing on the validity of a formally verified mathematical result.

Whether **we** understand the mathematics it produces may have considerable bearing on our ability to anticipate and mitigate its consequences.

And for the first time, I suspect the rate at which humanity acquires mathematical understanding is becoming a limiting factor in our ability to deal with mathematical progress.
