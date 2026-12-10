# What the Summary Left Out

Imagine two maps of the same delivery route. They name the same streets and show the same address. One has a small red bar across the bridge. Feed both maps through a text extractor and you might get identical lists of street names. Send a driver the original maps and you might get two different journeys.

In November, researchers at Google DeepMind published an evaluation for work where that difference counts. Their Multimodal Knowledge Agent benchmark gives AI assistants workspaces full of files they have to use together. A drawing may supply a dimension while a separate document supplies the tolerance. The job ends with something a colleague could open and use, such as a spreadsheet, slide deck or report. Of the 200 benchmark tasks, 176 call for creating or changing a file.

The researchers tried taking away Gemini 4 Carbon’s image-viewing tool. It could still write code to extract or process information. On a separate professional benchmark, GDPval, its overall score barely moved. On the harder criteria of the visual benchmark, its weighted score dropped by about six percentage points. It also took 28 percent more turns. Here, giving up the ability to look directly made the agent work harder and produce weaker work by the study’s measures.

There are two temptations here. One is to hand the agent every original file and hope it looks in the right place. The other is to build a beautifully tidy workspace where everything important comes through as text. I would want to debate what gets lost in each direction.

## Motion 1 · Keep the original within reach

A diagram can carry several kinds of evidence at once. The caption tells you what a shape represents. The arrangement tells you what it connects to. A crossed-out line can tell you what has changed. If the answer depends on any of those, an agent should be able to point to the actual page or region it used. A reader can then check the reasoning against the same object.

The counterargument is practical. An open folder full of original evidence can make the telling detail harder to find. For repeat work, a carefully made extraction with a reference back to the page may be easier to check than a model’s fresh reading of a hundred pages. Where would you draw that line?

## Motion 2 · Let the two versions disagree

Give the agent a sales chart and a clean table of the same numbers. The table is easier to add up. The chart may reveal that the sales periods are separated by a change in how the figures were collected. Either version can be wrong. The most revealing moment comes when both look plausible and point to different decisions.

Someone could build a small business around those disagreements. A second person who checks every page may cost too much. One who can quickly reach the few original figures that matter might make review worthwhile. Would customers buy that review on its own, or expect it to come with the finished report?

## Motion 3 · Count what the reviewer has to reconstruct

Suppose two assistants deliver equally attractive slide decks. One links the crucial figure back to a highlighted area on the original map. The other leaves the reviewer hunting for where it came from. A score for the finished slides might miss the difference. On the other hand, if the work is easy to reverse and nobody will need to open the deck again, a full trail can consume time that earns very little.

Where would you put the extra minute? Looking at the original before you hand over the work, or making later checks easier for whoever receives it?

## Motion 4 · Give the agent one expensive question

There is a middle course between eyeballing every page and converting the entire folder to text. Ask the agent which part of its answer would change if a visual detail were wrong. Then give it time to inspect that one view. That proposal puts an awkward burden on the agent: it must spot a dependency before it has seen the thing it depends on.

Try the motion on the delivery map. The summary gives the driver a route. What would make an assistant think to check whether the bridge is open? I would like to hear which clue you would put in the handoff, and which decision you would leave with the driver.
