Define list/arrays: a list or array is a data structure that stores an ordered collection of items, which can be accessed by their index. In JavaScript, arrays are commonly used for this purpose.



   // Here are five common array methods in JavaScript, with  examples:
       1. push() : push  Adds an element to the end of the array. 
           let arr1 = [1, 2, 3,4];
                      arr1.push(5); .arr1 will now be (1,2,3,4,5)

        2.pop() : this removes the last element from the array.    
               let  arr2 = [1, 2, 3,4];
                    arr2.pop();  arr2 will now be [1, 2,3]

        3.shift(): this removes the first element from the array.          
               let arr3 = [1, 2, 3];
                     arr3.shift();  arr3 is now [2, 3]

         4.unshift() :unshift Adds an element to the beginning of the array. 
                  let arr4 = [1, 2, 3];
                   arr4.unshift(0);  arr4 is now [0, 1, 2, 3]           

          5.splice(): splice also Adds or removes elements at a specific index. 
                    let arr5 = [1, 2, 3, 4];
                        arr5.splice(1, 2, 'a', 'b');  arr5 is now [1,  'a','b'];