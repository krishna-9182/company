import React from "react";
import "./Blogs.css";


export default function Blogs() {
const posts = ["How React Works", "Modern Web Design", "Why Responsive UI Matters"];


return (
<section className="blogs">
<h2>Blogs</h2>
<ul>
{posts.map(p => <li key={p}>{p}</li>)}
</ul>
</section>
);
}