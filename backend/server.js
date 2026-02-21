import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import Candidate from './registerCandidates.js';


mongoose.connect(process.env.mongoUrl).then(()=>{
    console.log('Connected to MongoDB');
}).catch((err)=>{
    console.error('Error connecting to MongoDB', err);
});




const app = express();
const PORT = 5000;



app.use(cors({
    origin: ['http://localhost:5173', 'https://votingsystem-ten.vercel.app']
}));
app.use(express.json());

app.get('/api', (req,res)=>{
    res.json({message: 'Hello coders!'})
    
})
app.get('/', (req,res)=>{
    res.send('Hello world!');

})

app.post('/registerCandidate', (req,res)=>{
    const {candidateName, partySymbol} = req.body
    const newCandidate = new Candidate({candidateName, partySymbol})
    newCandidate.save().then(()=>{
        res.json({message: 'Candidate registered successfully'})
    }).catch((err)=>{
        res.status(500).json({message: 'Error registering candidate', error: err})
    })
})


app.get('/candidates', (req,res)=>{
    Candidate.find().then((candidates)=>{

        res.json(candidates);

    }).catch((err)=>{
        res.status(500).json({message: 'Error fetching candidates', error: err})
    })
})


app.put('/vote/:id', (req,res)=>{
    const candidateId = req.params.id;
    Candidate.findByIdAndUpdate(candidateId, {$inc: {vote: 1}}).then((updatedCandidate)=>{
        res.json({message: 'Vote cast successfully', candidate: updatedCandidate})
    }).catch((err)=>{
        res.status(500).json({message: 'Error casting vote', error: err})
    })
})

app.get('/admin/getCandidates', (req,res)=>{
    Candidate.find().then((candidates)=>{
        res.json(candidates);
    }).catch((err)=>{
        res.status(500).json({message: 'Error fetching candidates', error: err})
    })
})


app.get('/aman', (req,res)=>{
    res.send('Hello Aman!');
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});