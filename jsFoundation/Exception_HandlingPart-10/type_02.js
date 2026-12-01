try {
    throw new Error('Yeah... Sorry');
}
catch (e) {
    console.log(e);
}


/*

The finally Block
The finally Statement runs unconditionally after the execution of the try/catch block. Its syntax is
The finally Block
The finally Statement runs unconditionally after the execution of the try/catch block. Its syntax is
*/

try {
    console.log('try');
} catch (e) {
    console.log('catch');
} finally {
    console.log('finally');
}           


try {
    console.log('try');
} catch (e) {
    console.log('catch');
} finally {
    console.log('finally');
}

/**
The finally Block
The finally Statement runs unconditionally after the execution of the try/catch block. Its syntax is
 * 
 */

try {
    console.log('try');
} catch (e) {
    console.log('catch');
} finally {
    console.log('finally');
}

/*Output: The Finally Block can also override the message of the catch block so be careful while using it.

Creating Custom Error Types
You can create custom error types by extending the built-in Error class. This can be useful for more specific error handling.

 */


class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateInput(input) {
    if (input < 0) {
        throw new ValidationError("Input must be a positive number");
    }
    return "Valid input";
}

try {
    validateInput(-5); // Throws ValidationError
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}