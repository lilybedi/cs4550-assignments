export default function Assignments() {
 return (
  <div id="wd-assignments">
   <input placeholder="Search for Assignments"
          id="wd-search-assignment" />
   <button id="wd-add-assignment-group">+ Group</button>
   <button id="wd-add-assignment">+ Assignment</button>
   <h3 id="wd-assignments-title">
    ASSIGNMENTS 40% of Total <button>+</button> </h3>
   <ul id="wd-assignment-list">
    <li className="wd-assignment-list-item">
     <a href="/courses/1234/assignments/1"
           className="wd-assignment-a" >
      A1 - ENV + HTML </a> 
      <p>
      Multiple Modules | Not available until May 6 at 12:00am | Due May 13 at 11:59pm | 100pts
      </p>
     </li>
   
   <li className="wd-assignment-list-item">
     <a href="/courses/1234/assignments/2"
           className="wd-assignment-a" >
      A2 - CSS + BOOTSTRAP </a> 
    <p>
    Multiple Modules | Not available until May 13 at 12:00am |
    Due May 20 at 11:59pm | 100pts
    </p>
     </li>
    
    <li className="wd-assignment-list-item">
     <a href="/courses/1234/assignments/2"
           className="wd-assignment-a" >
      A3 - JAVASCRIPT + REACT     </a> 
     <p>
      Multiple Modules | Not available until May 20 at 12:00am |
      Due May 27 at 11:59pm | 100pts
      </p>
    </li>

     </ul>
  </div>
);}
