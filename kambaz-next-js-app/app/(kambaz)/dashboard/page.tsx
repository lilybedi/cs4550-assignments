import Link from "next/link";
import Image from "next/image";
export default function Dashboard() {
    return (
        <div id="wd-dashboard">
            <h1 id="wd-dashboard-title">Dashboard</h1> <hr />
            <h2 id="wd-dashboard-published">Published Courses (12)</h2> <hr />
            <div id="wd-dashboard-courses">
                <div className="wd-dashboard-course">
                    <Link href="/courses/1234" className="wd-dashboard-course-link">
                        <Image src="/images/reactjs.png" width={200} height={150} alt="reactjs" />
                        <div>
                            <h5> CS1234 React JS </h5>
                            <p className="wd-dashboard-course-title">
                                Full Stack software developer
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                <div className="wd-dashboard-course">
                    <Link href="/courses/3458" className="wd-dashboard-course-link">
                        <Image src="/images/3458.jpg" width={200} height={150} alt="brain" />
                        <div>
                            <h5> PSYC3458 </h5>
                            <p className="wd-dashboard-course-title">
                                Biological Psychology course
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/1210" className="wd-dashboard-course-link">
                        <Image src="/images/1210.jpg" width={200} height={150} alt="jobs" />
                        <div>
                            <h5> CS1210 </h5>
                            <p className="wd-dashboard-course-title">
                                Co-op information course
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/4535" className="wd-dashboard-course-link">
                        <Image src="/images/4535.jpg" width={200} height={150} alt="coding" />
                        <div>
                            <h5> CS4535 </h5>
                            <p className="wd-dashboard-course-title">
                                Software Practicum
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/2500" className="wd-dashboard-course-link">
                        <Image src="/images/2500.jpg" width={200} height={150} alt="fundies" />
                        <div>
                            <h5> CS2500 </h5>
                            <p className="wd-dashboard-course-title">
                                Fundamentals of Computer Science 1
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/1161" className="wd-dashboard-course-link">
                        <Image src="/images/1161.jpg" width={200} height={150} alt="bunsen" />
                        <div>
                            <h5> CHEM1161 </h5>
                            <p className="wd-dashboard-course-title">
                                Chemistry for Science Majors
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/1111" className="wd-dashboard-course-link">
                        <Image src="/images/1111.jpg" width={200} height={150} alt="life" />
                        <div>
                            <h5> BIOL1111 </h5>
                            <p className="wd-dashboard-course-title">
                                Foundations of Biology
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/6200" className="wd-dashboard-course-link">
                        <Image src="/images/6200.jpg" width={200} height={150} alt="basepair" />
                        <div>
                            <h5> BINF6200 </h5>
                            <p className="wd-dashboard-course-title">
                                Bioinformatics programming
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/3000" className="wd-dashboard-course-link">
                        <Image src="/images/3000.jpg" width={200} height={150} alt="numbers" />
                        <div>
                            <h5> DS3000 </h5>
                            <p className="wd-dashboard-course-title">
                                Foundations of Data Science
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
                      <div className="wd-dashboard-course">
                    <Link href="/courses/3302" className="wd-dashboard-course-link">
                        <Image src="/images/3302.jpg" width={200} height={150} alt="writing" />
                        <div>
                            <h5> ENGW3302 </h5>
                            <p className="wd-dashboard-course-title">
                                Advanced Writing in the Technical Professions
                            </p>
                            <button> Go </button>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
