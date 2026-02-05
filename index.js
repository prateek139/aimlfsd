const http = require('http');
const fs = require('fs').promises;


const server = http.createServer((req , res)=>{
    res.writeHead(200 , {'content-type': 'text/plain'});

    fs.readFile('data.json','utf-8').then((data)=>{
        console.log("It was successfull. Data is: ",data);
        res.write(data);res.end("hello world!\n");
    }).catch((error)=>{
        console.log("Error is: ",error);
    })
    
    
} );

const PORT = 3000;
server.listen(PORT , () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})