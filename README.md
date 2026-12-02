# Algorithms

## Sorting Algorithms

I implemented each algorithm and then implemented some tests to check the performance in different scenarios.

The best case refers to an input array that is already sorted. Worst case refers to an input array that is in perfect reverse order. The randomized input test gets an array of random numbers. The duplicated input test array contains alternating ones and zeroes.

### Bubble

Just the description of this algorithm sounds inefficient, and it is. Where merge sort and quick sort take maybe 4ms to sort ten thousand elements, bubble takes between 600ms to 900ms depending on the case. The best case is comparable to merge sort and quick sort, and the duplicated case performance is actually faster than merge sort and on par with quicksort.

More or less, a useless algorithm. Both merge sort or quicksort are better options.

### Merge

Out of the tested algorithms, merge sort was quickest with the best and worst case scenarios.

### Quick

I am really amazed by the simplicity of this algorithm. It's beautiful stuff.

Quicksort performed slightly worse than merge sort for the best and worst case scenarios, but sorted ten thousand randomized elements on average 1ms quicker and ten thousand duplicated cases in half the time.

This algorithm uses the concept of a "pivot point". Basically, the value of one array element is taken and the other elements of the array are split into two sub-arrays. The elements that are less than the pivot point value are put into one array, and the elements that are greater than the pivot point value are put into a separate array. These sub-arrays are then sorted independently before being put back together and returned.

There are different strategies for choosing a pivot point. You could select the last element, or a middle element, or a random element from the input array.

I think selecting the last element is a bad approach - if the array is already mostly ordered, then you'll end up with many iterations of the function where the input array isn't evenly split into two arrays of elements, but all the elements are just put into one of the arrays.

I tried out using a middle pivot and a random pivot, and while both were much better, the middle pivot was on average a little quicker.

### Analysis

So when choosing a sort algorithm, it is worth taking into consideration whether the input data is likely to be already partially sorted or not. If it is expected to be partially sorted already, merge sort would be quicker, but if the data is in a completely random order then quick sort is the better option.

My implementation of quicksort uses a third sub-array which is the `middle`, which stores all the input elements that are equal to the pivot point value. If the input array has a large number of duplicate values, then this algorithm sorts faster than merge sort, since the `middle` array does not need to be sorted. In my tests, quick sort was roughly twice as fast as merge sort for input arrays with a large number of duplicate values.

It was difficult to tell any difference on the tests since the test times reported by Vitest don't seem to be that accurate (every test I tried with small input sizes just reported zero milliseconds), but insertion sort works better than the other algorithms with small input sizes. The merge sort and quicksort algorithms now defer to insertion sort for input sizes with ten or less elements, and this has yielded a notable performance boost.
