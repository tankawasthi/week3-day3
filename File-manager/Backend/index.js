const express= require('express');
const fs = require('fs').promises;
const cors = require('cors');
const path = require('path');

const app = express();
const PORT= 5000;
const FILE_DIR =path.join(__dirname,'files');

app.use(cors());
app.use(express.json());

app.get('/files',async(requestAnimationFrame,res)=>{
    try{
        const files = await fs.readdir(FILE_DIR);
        res.json(files);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});
app.get('/files/:filename',async(req,res)=>{
    try{
        const content =await fs.readFile(path.join(FILE_DIR,req.params.filename),'utf8');
        res.json({content});
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

app.post('/files',async(req,res)=>{
    const{filename,content}=req.body;
    try{
        await fs.writeFile(path.join(FILE_DIR,filename),content);
        res.json({message:'file created'});
    }catch(err){
        res.status(500).json({error:err.message});
    }
})
app.put('/files/:filename', async (req, res) => {
  const { content } = req.body;
  try {
    await fs.writeFile(path.join(FILE_DIR, req.params.filename), content);
    res.json({ message: 'File updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.delete('/files/:filename', async (req, res) => {
    try {
        await fs.unlink(path.join(FILE_DIR,req.params.filename));
        res.json({message:'file deleted'});
    }catch(err){
        res.status(500).json({error:err.message});
    }
})
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
