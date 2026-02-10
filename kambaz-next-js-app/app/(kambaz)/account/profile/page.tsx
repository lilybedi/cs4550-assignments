import Link from "next/link";
import { FormControl } from "react-bootstrap";
export default function Profile() {
  return (
    <div className="wd-main-content-offset" id="wd-profile-screen">

      <FormControl id="wd-username"
             placeholder="username"
             className="mb-2"/><br />
      <FormControl id="wd-password"
             placeholder="password" type="password"
             className="mb-2"/><br />
      <FormControl id="wd-firstname"
             placeholder="alice"
             className="mb-2"/><br />
      <FormControl id="wd-lastname"
             placeholder="wonderland"
             className="mb-2"/><br />
      <FormControl id="wd-dob"
             placeholder="mm/dd/yyyy" type="date"
             className="mb-2"/><br />
      <FormControl id="wd-dob"
             placeholder="alice@wonderland.com"
             className="mb-2"/><br />


      <Link id="wd-signin-btn"
            href="/account/profile"
            className="btn btn-primary w-100 mb-2">
            Sign Out </Link><br />
    </div>
);}
