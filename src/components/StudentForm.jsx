import { useState, useEffect } from "react";

import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Grid
} from "@mui/material";

import ResultCard from "./ResultCard";
import StudentTable from "./StudentTable";


function StudentForm() {


  const [studentName, setStudentName] = useState("");

  const [marks, setMarks] = useState({
    tamil: "",
    english: "",
    maths: "",
    science: "",
    social: ""
  });


  const [students, setStudents] = useState([]);

  const [result, setResult] = useState(null);


  const [editId, setEditId] = useState(null);


  const [search, setSearch] = useState("");



  // Load students from Local Storage
  useEffect(() => {

    const savedStudents = JSON.parse(
      localStorage.getItem("students")
    );


    if(savedStudents){

      setStudents(savedStudents);

    }


  }, []);





  // Save students to Local Storage
  useEffect(() => {


    localStorage.setItem(
      "students",
      JSON.stringify(students)
    );


  }, [students]);






  const handleChange = (e)=>{

    setMarks({

      ...marks,

      [e.target.name]:e.target.value

    });

  };






  const calculateGrade = ()=>{


    const total =

      Number(marks.tamil) +

      Number(marks.english) +

      Number(marks.maths) +

      Number(marks.science) +

      Number(marks.social);



    const average = total / 5;



    let grade;



    if(average >= 90)

      grade="A+";


    else if(average >= 80)

      grade="A";


    else if(average >= 70)

      grade="B";


    else if(average >= 60)

      grade="C";


    else

      grade="Fail";




    return {

      total,

      average,

      grade

    };


  };







  const handleSubmit=(e)=>{


    e.preventDefault();



    if(

      !studentName ||

      !marks.tamil ||

      !marks.english ||

      !marks.maths ||

      !marks.science ||

      !marks.social

    ){

      alert("Please fill all fields");

      return;

    }




    const resultData = calculateGrade();




    const student = {


      id: editId || Date.now(),


      name: studentName,


      ...marks,


      ...resultData


    };






    if(editId){


      const updatedStudents = students.map((item)=>

        item.id === editId

        ? student

        : item

      );


      setStudents(updatedStudents);


      setEditId(null);


    }

    else{


      setStudents([

        ...students,

        student

      ]);


    }






    setResult(student);





    setStudentName("");



    setMarks({

      tamil:"",

      english:"",

      maths:"",

      science:"",

      social:""

    });


  };








  const deleteStudent=(id)=>{


    setStudents(

      students.filter(

        student => student.id !== id

      )

    );


  };







  const editStudent=(student)=>{


    setEditId(student.id);



    setStudentName(student.name);



    setMarks({

      tamil:student.tamil,

      english:student.english,

      maths:student.maths,

      science:student.science,

      social:student.social

    });


  };









  const filteredStudents = students.filter((student)=>

    student.name

    .toLowerCase()

    .includes(search.toLowerCase())

  );








  return (

    <Card sx={{margin:3}}>


      <CardContent>



        <Typography

        variant="h4"

        mb={3}

        >

          Student Grade Calculator

        </Typography>





        <TextField

        fullWidth

        label="Search Student"

        value={search}

        onChange={(e)=>setSearch(e.target.value)}

        sx={{mb:3}}

        />







        <form onSubmit={handleSubmit}>



        <Grid container spacing={2}>




          <Grid item xs={12}>


            <TextField

            fullWidth

            label="Student Name"

            value={studentName}

            onChange={(e)=>

              setStudentName(e.target.value)

            }


            />

          </Grid>








          {

          Object.keys(marks).map((subject)=>(


            <Grid

            item

            xs={12}

            md={4}

            key={subject}

            >


              <TextField


              fullWidth


              type="number"


              label={subject}


              name={subject}


              value={marks[subject]}


              onChange={handleChange}


              />


            </Grid>


          ))

          }







          <Grid item xs={12}>


            <Button

            variant="contained"

            type="submit"

            >

            {

            editId

            ?

            "Update Student"

            :

            "Calculate Grade"

            }


            </Button>



          </Grid>



        </Grid>



        </form>









        {

          result &&

          <ResultCard result={result}/>


        }








        {

        filteredStudents.length > 0 &&


        <StudentTable


        students={filteredStudents}


        deleteStudent={deleteStudent}


        editStudent={editStudent}


        />


        }



      </CardContent>


    </Card>


  );

}


export default StudentForm;