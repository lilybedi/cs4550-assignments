import CourseNavigation from "../../Navigation";
import Modules from "../modules/page";
import CourseStatus from "./Status";
export default function Home() {
  return (
    <div id="wd-home">
      <div className="d-flex" id="wd-home">
        <div className="wd-course-nav"> 
          <CourseNavigation />
        </div>

        <div className="d-none d-lg-block">
          <Modules />
        </div>
        <div>
          <CourseStatus />
        </div>
      </div>
    </div>


  );
}
