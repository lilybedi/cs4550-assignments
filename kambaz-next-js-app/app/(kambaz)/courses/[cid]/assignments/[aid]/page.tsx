export default function AssignmentEditor() {
  return (
    <div id="wd-assignments-editor">
      <label htmlFor="wd-name">Assignment Name</label>
      <input id="wd-name" defaultValue="A1 - ENV + HTML" /><br /><br />
      <textarea id="wd-description">
        The assignment is available online Submit a link to the landing page of
      </textarea>
      <br />
      <table>
        <tr>
          <td align="right" valign="top">
            <label htmlFor="wd-points">Points</label>
          </td>
          <td>
            <input id="wd-points" defaultValue={100} />
          </td>
        </tr>
        <tr>
          <td align="right" valign="top">
            <label htmlFor="wd-assignment-group">Assignment Group</label>
          </td>
          <td>
            <select id="wd-assignment-group">
              <option value="Assignments">Assignments</option>
              <option value="Quizzes">Quizzes</option>
              <option value="Exams">Exams</option>
              <option value="Project">Project</option>
            </select>
          </td>
        </tr>
        <tr>
          <td align="right" valign="top">
            <label htmlFor="wd-assignment-group">Assignment Group</label>
          </td>
          <td>
            <select id="wd-submission-type">
              <option value="online">Online</option>
              <option value="irl">In person</option>
            </select>
          </td>
        </tr>
        <tr><td>
<td align="right" valign="top">
            <label htmlFor="wd-submission-type">Submission Type</label>
          </td>

          <input type="checkbox" name="wd-submission-type" id="wd-submission-type-text" />
          <label htmlFor="wd-submission-type-text">Text entry</label><br />

          <input type="checkbox" name="wd-submission-type" id="wd-submission-type-url" />
          <label htmlFor="wd-submission-type-url">Website URL</label><br />

          <input type="checkbox" name="wd-submission-type" id="wd-submission-type-media" />
          <label htmlFor="wd-submission-type-media">Media Recordings</label><br />

          <input type="checkbox" name="wd-submission-type" id="wd-submission-type-annotation" />
          <label htmlFor="wd-submission-type-annotation">Student Annotation</label><br />

          <input type="checkbox" name="wd-submission-type" id="wd-submission-type-file" />
          <label htmlFor="wd-submission-type-file">File Uploads</label><br />

        </td></tr>
        <tr>
          <td align="right" valign="top">
            <label htmlFor="wd-assign-to">Assign to</label>
          </td>
          <td>
            <input id="wd-points" defaultValue="Everyone" />
          </td>
        </tr>
        <tr>
          <td>
            <label htmlFor="wd-due-date">Due</label>
          </td>
          <td>
            <input type="date"
              defaultValue="2024-05-13"
              id="wd-due-date" />
          </td>
        </tr>
        <tr>
          <td>
            <label htmlFor="wd-avail-start">Available from</label>
          </td>
          <td>
            <input type="date"
              defaultValue="2024-05-13"
              id="wd-avail-start" />
          </td>
        </tr>
                <tr>
          <td>
            <label htmlFor="wd-avail-end">Until</label>
          </td>
          <td>
            <input type="date"
              defaultValue="2024-05-13"
              id="wd-avail-end" />
          </td>
        </tr>
      </table>
    </div>
  );
}

