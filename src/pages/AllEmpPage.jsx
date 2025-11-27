import React, { useEffect, useState } from 'react'
import { api } from '../axios/axiosInstance'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import { Link, useNavigate, useParams } from 'react-router-dom'

const AllEmpPage = () => {

  const [employees, setEmployees] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  let { id } = useParams()
  console.log(id);

  // let navigate = useNavigate()


  async function getAllEmployees() {

    try {
      setIsLoading(true)
      let res = await api.get("/employees")
      setEmployees(res.data);
    } catch (error) {
      toast.error("Somethinn went wrong")
      // setIsLoading(false)
      console.log(error);
    } finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    getAllEmployees()
  }, [])

  console.log(isLoading);
  console.log(employees)

  async function handleDelete(id) {
    try {
      if (confirm("Are you sure")) {
        let res = await api.delete(`/employees/${id}`)
        console.log(res)
        getAllEmployees()
        // window.location.reload() //! for forcefully relaod
      }
    } catch (err) {
      console.log(err);
      toast.success("User deleted")
    }
  }
  return (
    <div>
      <Navbar />

      <section className=' '>
        <header>
          <h1>All Employees</h1>
          <p>Total Emp : {employees.length}</p>
        </header>
        <main className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 justify-items-center items-center'>
          {employees.map((emp) => {
            return (
              <div key={emp.id} className='border w-80 mt-6 mx-6  px-6 py-8'>
                <h2>Employee ID : {emp.empId}</h2>
                <h2> Username : {emp.username}</h2>
                <h2>Email : {emp.email}</h2>
                <h2>Designation : {emp.designation}</h2>
                <h2>Age : {emp.age}</h2>
                <h2>Date of Joining : {emp.dateOfJoining}</h2>
                <Link to={`/edit-emp/${emp.id}`}>
                  <button className='border bg-yellow-400 mx-2'>Edit</button>
                </Link>
                  <button className='border  bg-red-500' onClick={()=>handleDelete(emp.id)}> Delete</button>
              </div>
            )
          })}
        </main>
      </section>
    </div>
  )
}

export default AllEmpPage