# Interactive Operating Systems

Fall 2026 Independent Study: Creating interactive visualizations to aid in the understanding of operating systems concepts.

The following visualizations are adapted from the [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) text book by Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau. Thank you for making this textbook free, and all of the code for the homeworks and project available!!

### Notes about the visualizations

These visualizations are built using [p5.js](https://github.com/processing/p5.js), and are hosted on github pages. Refreshing the page will reset everything you have saved, so be careful with that!

## [CPU Scheduler](https://adamliewehr.github.io/Interactive-Operating-Systems/CPU_Scheduler/)

This visualization is inspiried by [chapter 7](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf) in the OSTEP textbook.

### Instructions:

This tool is used for comparing different CPU scheduing algoritms.

Start by selecting an algorithm from the dropdown. Once you select an algorithm, you can add processes to the simulation by providing a start time, burst time, and priority level. Note that some algorithms do not rely on priority to schedule processes, but by assigning a priority to each process allows you to compare all algorithms (ones that do and don't rely on priority) without having to always edit or add new processes.

Once you input all of your processes, you can edit them by clicking on the process under the "current procesess" section.

Now, you can run the simulation by clicking "run simulation." You can watch the simulation play out, and adjust the delay slider to make it go faster or slower. There is also an option to change into "step mode," which pauses the simulation, and allows you to step forward and backward.

You can view the process schedule as well as the ready queue.

After the simulation reaches its last step, a display of metrics will be visible to the right of the display slider. This allows you to compare different algorithms.

## [Free Space Management](https://adamliewehr.github.io/Interactive-Operating-Systems/Free_Space_Management/)

This visualization is inspiried by [chapter 17](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf) in the OSTEP textbook. The [code](https://github.com/adamliewehr/Interactive-Operating-Systems/tree/main/Free_Space_Management), especially the [malloc.js](https://github.com/adamliewehr/Interactive-Operating-Systems/blob/main/Free_Space_Management/malloc.js) file is heavily derived from the code provided [here](https://github.com/remzi-arpacidusseau/ostep-homework/tree/master/vm-freespace/malloc.py).

### Instructions:

This tool is used for comparing different free space management policies, and how they behave with and without coalescing.

To start, choose an algorithm/policy, the total size of your memory (somewhere between 100 and 500 is usually fine, since you can adjust the amount of memory your processes consume), whether or not you want the free list to be coalesced or not, and if you'd like to track your current sequence of actions. Click "good to go" when you are done.

Once you click "good to go" you'll be presented with a lot of things. Please use the guide below to navigate.

![Guide](free_space_management_guide.svg)
The area outlined in red (not the free list which is outlined in neon green, but the area outlined in the red dotted line) is for managing processes. You can input a size for your process, and click "add process" to add that process to memory. You will see that your process takes up the amount of memory that you specified. If you chose to "save your current run", you will see your action reflected in the "current run" box (outlined in pink). Here you can see the history of your actions, as well as edit them. You can also click "clear processes" to, you guessed it, clear the processes!!1

To remove processes from memory, you can simply click on them inside the memory space (outline in orange). This will remove the process from memory, and the free list will reflect this change. Your actions will also be logged in the console (outlined in blue). If you try to add a process that does not fit in the memory space, your action will still be logged to the current run, and you will see a message in the console that says "[time]: Failed to add process of size [size]. Reason: too large"

To replay your current run, you can click "use current run" (which is in the space outline in booger green) which will clear the current memory space and let you step forward through the sequence that you saved. You can also jump to the end of the run in case you are in a hurry...

If you'd like to save your current run for later, you can give it a name by inputing the name into the "current run name" (in the section outlined in cyan), and then clicking "bank current run." This will save the run to the "saved runs" dropdown where it can be loaded and edited. There are three sample runs named example1, example2 and example3 (very creative I know). You can load these runs and play around with them. They create some not so bland cases for different policies (they aren't super exciting either). I would reccomend trying to create your own interesting cases.

In the bottom right you'll see a metrics console (also outlined in purple). This is a log of the sequences that have finished, along with some statistics about them, such as the number of blocks (which is how many times a process was too big to insert), the number of segments at the end of the run, and the average segment size. This is useful because you can create an interesting case, save it, and then try it out with the different policies, which allows you to do a direct comparison.

# Notes

There are probably bugs in these visualizations for some of the smaller things, so please feel free to submit an issue on github, or even just change it yourself!

Also, if you have any other ideas for visualizations from the OSTEP book, feel free to add those too. The only ask is that they should be accessible from a browser with no additional downloads. I built the the original visualizations with p5.js which can be viewed with github pages, but anything that can accessed from the web is fine!

# Book Citation

```
Operating Systems: Three Easy Pieces
Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau
Arpaci-Dusseau Books
November, 2023 (Version 1.10)
```
