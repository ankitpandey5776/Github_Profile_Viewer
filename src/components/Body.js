import { use, useEffect, useState } from "react";

function Body(){
        const [profile,setprofile]=useState([]);
        const [numberofprofile,setnumberofprofile]=useState("");
        const [nameInput, setNameInput] = useState("");

         async function generateprofile(count){
            let random=Math.floor(1+Math.random()*10000)
            const response=await fetch(`https://api.github.com/users?since=${random}&per_page=${count}`)
            const data =await response.json();
            
            setprofile(data);
        }
         async function searchProfile(name) {
            if (!name) return;
            const response = await fetch(`https://api.github.com/users/${name}`);
            if (response.status === 200) {
            const data = await response.json();
            setprofile([data]); // set as array for consistency with multiple profiles
            } else {
            setprofile([]); // or set error state if you want
            alert("User not found");
            }
        }

        useEffect(()=>{
            generateprofile(10);
        },[])
    
    return(
        <div>
            <div className="row-search">
            <div className="but">
                 {/* creating a searchbox (in which user puts a number) an on clicking on search button the number(entered) of profiles is rendered/searched */}
                <input type="text" className="input" placeholder="search here" value={numberofprofile} onChange={(e)=>{setnumberofprofile(e.target.value)}}></input>
                <button onClick={()=>generateprofile(Number(numberofprofile))}> Search Profiles</button>
            </div>
            

            <div className="namesearch">
                <input type="text" className="nameinput" placeholder="Search Name" value={nameInput}  onChange={(e) => setNameInput(e.target.value)}></input>
                <button onClick={()=>searchProfile(nameInput)}> Search Name</button>
            </div>
             </div>
          <div className="profiles">
       
            

            {
                profile.map((value)=>{
                    return(
                    <div key={value.id} className="cards"> 
                        <img src={value.avatar_url}></img>
                        <h2>{value.login}</h2>
                        <a href={value.html_url} target="_blank">Profile</a>
                    </div>
                    )
                })
            }
          </div>
        </div>
    )
}
export default Body;