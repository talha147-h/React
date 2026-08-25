import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {BrowserRouter,Routes,Route,useParams,NavLink} from "react-router-dom";
import {useEffect,useState} from "react";


const root = ReactDOM.createRoot(document.getElementById('root'));


const Home = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/posts')
 .then((data)=>data.json())
 .then((data)=>setPosts(data));
}, []); 
    return <div>
      <div className="container">
        {
          posts.map((post) => {
            return <NavLink to={`/post/${post.id}`}> {post.title}</NavLink>
          })
        }
      </div>
    </div>
};





const About = () => {
    return <h1>About Page</h1>;
};

const Profile = () => {
    return <h1>Profile Page</h1>;
};

const SayUser = () => {
    const params = useParams();

    console.log("params", params);

    return (
        <div>
            <h1>Your Name is {params.userName}</h1>
        </div>
    );
};
const PostPage= () => {
  const params = useParams();
  console.log("params", params);

const [data, setData] = useState({});

 useEffect(() => {
      fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`)
      .then((data)=>data.json())
      .then((data)=>setData(data))
    }, []);

    console.log("data", data);

    if(data===null)return <h1>Loading...</h1>
  return (
    <div>
    <h1>{data.title}</h1>
    <p>{data.body}</p>
    </div>
  );
};


root.render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Home/>}/>

                <Route path="/about" element={<About/>}/>
                
                <Route path="/post/:postId" element={<PostPage/>}/>

                <Route path="/user/:userName" element={<SayUser/>}/>

                <Route path="/account">
                    <Route path="profile" element={<Profile/>}/>
                </Route>

            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);
// root.render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//       </Routes>
//     </BrowserRouter>
//   </React.StrictMode>
// );