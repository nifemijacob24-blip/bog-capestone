import express from 'express'
import bodyParser from 'body-parser'

const app = express()
app.use(express.static('public'))
var posts =  []
app.use(bodyParser.urlencoded({extended:true}))
let i=-1

app.get('/', (req,res)=>{
    res.render('index.ejs',{post:posts})
})
app.get('/post/edit/:id',(req,res)=>{
    const requestedId = parseInt(req.params.id)
    const foundPost = posts.find(post=> post.id === requestedId);

    if(foundPost){
        res.render('edit.ejs',{post:foundPost})
    }
})

app.post('/edit/:id',(req,res)=>{
    const requestedId = parseInt(req.params.id)
    const foundPost = posts.find(post=> post.id === requestedId);

    if(foundPost){
        foundPost.title = req.body['title']
        foundPost.content= req.body['content']
        res.redirect('/')
    }
})

app.get('/post/:id',(req,res)=>{
    const requestedId = parseInt(req.params.id);
    const foundPost = posts.find(post => post.id === requestedId);

    if (foundPost) {
        res.render('post.ejs', { 
            post: foundPost 
        });
    } else {
        // Handle case where post isn't found (optional)
        res.redirect('/'); 
    }
});

app.get('/post/delete/:id',(req,res)=>{
    const requestedId = parseInt(req.params.id);
    const foundPost = posts.find(post => post.id === requestedId);

    if (foundPost) {
        posts = posts.filter(post => post.id !== requestedId)
        res.redirect('/');
    } else {
        // Handle case where post isn't found (optional)
        res.redirect('/'); 
    }
})

app.post('/submit', (req,res)=>{
    i++
    var newpost ={
        id: i,
        title: req.body['title'],
        content: req.body['content']
    }
    posts.unshift(newpost)



    res.render('index.ejs', {
        post: posts
    })
})

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});