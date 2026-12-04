import './StudentDashboard.css'


function StudentDashboard() {
  return (

    <div className='student-data'>


      <h1>Student Management</h1>

      <table>

        <thead>

          <tr>

            <th>

              Name
            </th>

            <th>
              Age
            </th>

            <th>

              Class
            </th>

            <th>

              Status
            </th>

          </tr>

        </thead>

        <tbody>

          <tr>
            <td>John</td>
            <td>20</td>
            <td>SS2</td>
            <td>Active</td>
          </tr>

          <tr>
            <td>Mary</td>
            <td>19</td>
            <td>SS1</td>
            <td>Active</td>
          </tr>

          <tr>
            <td>David</td>
            <td>22</td>
            <td>SS3</td>
            <td>Inactive</td>
          </tr>

          <tr>
            <td>Sarah</td>
            <td>18</td>
            <td>SS2</td>
            <td>Active</td>
          </tr>

        </tbody>


      </table>

    </div>
  )

}