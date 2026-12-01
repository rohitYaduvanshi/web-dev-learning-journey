// Syntax

try {
  // Code that may throw an error
} catch (error) {
  // Code to handle the error
} finally {
  // Optional: Code that runs regardless of success or error
}

// CODE HERE--->

try {
    let res = 10/0;
    if (!isFinite(res)){
        throw new Error("Cannot divide by zero.");
    }
    console.log(res);
} catch(error){
    console.error("Error occurred: ", error.message);
} finally {
    console.log("Execution completed");
}

/*
The try block attempts to divide 10 by 0, which results in Infinity. It then checks if the result is not a finite number using isFinite(). Since division by zero gives Infinity, an error is thrown with the message "Cannot divide by zero."
The catch block catches the thrown error and prints "Error occurred: Cannot divide by zero" to the console.
The finally block always executes, printing "Execution completed" to the console, regardless of whether an error occurred or not.


Throwing Custom Errors
Sometimes, the standard JavaScript errors are not sufficient for our application needs.
 In such cases, you can throw custom errors using the throw statement.
*/

function check(age){
    if (age < 18){
        throw new Error("Age must be greater than 18.");
    }
    console.log("Access granted!")
}
try{
    check(16);
}catch (error){
    console.log(error.message)
}

/*
The check() function checks if the age is less than 18. If it is, it throws an error with the message "Age must be 18 or above."
The try block calls the check() function with 16 as the argument. Since 16 is less than 18, an error is thrown.
The catch block catches the error and displays the error message "Age must be 18 or above" using console.error().


Using Finally for Cleanup
The finally block is executed regardless of whether an error occurred or not
*/


try {
    console.log("Trying...");
    throw new Error("An error occurred")
} catch(error){
    console.error(error.message)
} finally{
    console.log("Cleaning up....")
}


/*
The try block attempts to execute the code inside it, first printing "Trying..." to the console, then throwing a new error with the message "An error occurred."
The catch block catches the thrown error and prints the error message "An error occurred" to the console using console.error().
The finally block always runs, no matter what, and prints "Cleaning up..." to the console, ensuring any necessary cleanup happens.

*/


try {
    dadalert("Welcome Fellow Geek! ");
}catch(err){
    console.log(err);
}
// we make use of 'dadalert' which is not a reserved keyword and is neither defined hence we get the error.  


/*
Syntax
The try statement allows you to check whether a specific block of code contains an error or not. The catch statement allows you to display the error if any are found in the try block.

try {
     Try Block to check for errors.
}
catch(err) {
      Catch Block to display errors.
}


our catch block will not run as there's no error in the above code and hence we get the output 'Value of variable a is: 10'.

JavaScript Throw Statement
The throw statement allows you to create custom error messages and throw exceptions manually.
*/

throw new Error("Error message")

/**
throw creates a custom error.
It can be used to stop the execution of a program and pass control to error handling mechanisms.
You can throw any type of object (string, number, object, etc.), but it's common to throw an instance of Error.
*/


