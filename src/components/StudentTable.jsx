import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button
} from "@mui/material";


function StudentTable({ students, deleteStudent, editStudent }) {


  return (

    <TableContainer
      component={Paper}
      sx={{ marginTop: 3 }}
    >

      <Table>


        <TableHead>

          <TableRow>

            <TableCell>Name</TableCell>

            <TableCell>Tamil</TableCell>

            <TableCell>English</TableCell>

            <TableCell>Maths</TableCell>

            <TableCell>Science</TableCell>

            <TableCell>Social</TableCell>

            <TableCell>Total</TableCell>

            <TableCell>Average</TableCell>

            <TableCell>Grade</TableCell>

            <TableCell>Action</TableCell>

          </TableRow>

        </TableHead>



        <TableBody>


        {
          students.map((student)=>(


            <TableRow key={student.id}>


              <TableCell>
                {student.name}
              </TableCell>


              <TableCell>
                {student.tamil}
              </TableCell>


              <TableCell>
                {student.english}
              </TableCell>


              <TableCell>
                {student.maths}
              </TableCell>


              <TableCell>
                {student.science}
              </TableCell>


              <TableCell>
                {student.social}
              </TableCell>


              <TableCell>
                {student.total}
              </TableCell>


              <TableCell>
                {student.average}
              </TableCell>


              <TableCell>
                {student.grade}
              </TableCell>



              <TableCell>


                <Button

                variant="contained"

                size="small"

                onClick={() =>
                  editStudent(student)
                }

                sx={{marginRight:1}}

                >

                  Edit

                </Button>




                <Button

                variant="contained"

                color="error"

                size="small"

                onClick={() =>
                  deleteStudent(student.id)
                }

                >

                  Delete

                </Button>


              </TableCell>



            </TableRow>


          ))
        }



        </TableBody>


      </Table>


    </TableContainer>

  );

}


export default StudentTable;