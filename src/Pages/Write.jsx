import React from "react";
import Navbar from "../Components/Navbar";



const Write= () =>{
    
    return(
        <>
        <Navbar/>

        <form>
            <h1>Write About Your Content</h1>
            <label>Name</label>
            <input type="text" name="name" className="text" />
            <label>Content</label>
            <textarea className="text-con"></textarea>
            <label>Image</label>
            <input type="file" name="name" className="text-img" />
            <button type="submit" className="btn btn-big">Submit</button>
        </form>
        </>
    )
}
export default Write