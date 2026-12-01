// Advanced: try...catch with async/await

/*
The fetchData() function uses async to allow asynchronous operations. It tries to fetch data from the URL "https://api.example.com/data" using the fetch() function.
If the fetch is successful, it converts the response to JSON format using await res.json() and then logs the data to the console.
If an error occurs during the fetch operation (like a network issue), the catch block catches the error and logs an error message with the error details.

*/

async function fetchData(){
    try{
        let res = await fetch("https://api.example.com/data");
        let d = await res.json();
        console.log(d);
    }catch(error){
        console.log("Error fetching data: ", error.message);
    }
}

fetchData();