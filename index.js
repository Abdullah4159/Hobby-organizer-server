require('dotenv').config()
const express = require('express')
const cors=require('cors')
const app = express()
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())



const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = `mongodb+srv://${process.env.Db_name}:${process.env.Db_pass}@cluster0.iywvybz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    
    const databaseCollection=client.db('HobbyDB').collection('Hobbies');

    app.post('/hobbies',async(req,res)=>{
      const newHobbies=req.body;
      const result=await databaseCollection.insertOne(newHobbies)
      res.send(result)
    })
   
    app.get('/hobbies',async(req,res)=>{
     const result=await databaseCollection.find().toArray();
     res.send(result)
    })

    app.get('/hobbies/:id',async(req,res)=>{
      const id=req.params.id;
      const query={_id: new ObjectId(id)}
      const result=await databaseCollection.findOne(query)
      res.send(result)
    })

    app.put('/hobbies/:id',async(req,res)=>{
      const id=req.params.id
      const filter={_id: new ObjectId(id)}
      const options = { upsert: true };
      const newHobbies=req.body;
      const updateDoc={
        $set:newHobbies
      }
      const result=await databaseCollection.updateOne(filter,updateDoc,options)
      res.send(result)
    })

    app.delete('/hobbies/:id',async(req,res)=>{
      const id=req.params.id;
      const query={_id: new ObjectId(id)}
      const result=await databaseCollection.deleteOne(query)
      res.send(result)
    })

   
  } finally {
   
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
