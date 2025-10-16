
function StudentProfile(props) {
  const { id, name, email, course, cohort, status } = props;

  return (
  <>
    <div className="profile-container" >
      <h3>Student Profile</h3>
      <p><b>ID:</b> {id}</p>
      <p><b>Name:</b> {name}</p>
      <p><b>Email:</b> {email}</p>
      <p><b>Course:</b> {course}</p>
      <p><b>Cohort:</b> {cohort}</p>
    </div>
  </>
);
}

export default StudentProfile;