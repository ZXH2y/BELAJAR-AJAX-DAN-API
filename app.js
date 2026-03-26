// const req = new XMLHttpRequest(); 
// let data;
 
// req.onload = function(){ 
//     data = JSON.parse(this.responseText);
//     console.log(data);
// }

// req.onerror = function(){
//     console.log("Error", this);    
// }

// req.open('GET', 'https://swapi.dev/api/people/20');
// req.send(); 



// cara 1 

// fetch('https://swapi.dev/api/people/1')
//     .then((res)=> {
//         if(!res.ok){
//             throw Error("Tidak bisa melakukan fetch data");
//         }
//         return res.json();
//     })
//     .then((data) => {
//         console.log('json 1 ',data);
//         return fetch('https://swapi.dev/api/people/2')
//     })
//     .then((res) => {
//             console.log('request ke 2 ')
//             if(!res.ok){
//             throw Error("Tidak bisa melakukan fetch data");
//         }
//         return res.json();
//     })
//     .then((data) => {
//         console.log('json 2 ',data);        
//     })
//     .catch((err) => {
//         console.log('error', err);        
//     });  


// cara 2 

const loadPeople = async () => {
    try{
        const res = await fetch('https://swapi.dev/api/people/1');
        const data = await res.json();
        console.log(data);

        const res2 = await fetch('https://swapi.dev/api/people/2');
        const data2 = await res2.json();
        console.log(data2);
    }catch(err){
        console.log('error', err);
        // alert('Error: endpoinnya salah goblok ');
    }
    

};
loadPeople();