import React from 'react'
import Student from './Components/Student'
import BookCard from './Components/BookCard'
import EmployeeCard from './Components/EmployeeCard'
import Button from './Components/Button'
import CourseCard from './Components/CourseCard'
import MovieCard from './Components/MovieCard'
import ProductCard from './Components/ProductCard'
import ProfileCard from './Components/ProfileCard'
import Company from './Components/Company'
import Login from "./Components/Login"
import Stock from "./Components/Stock"
import Result from "./Components/Result"
import Age from "./Components/Age"
import Premium from "./Components/Premium"
import Discount from "./Components/Discount"
import Status from "./Components/Status"
import Dashboard from "./Components/Dashboard"
import Greeting from "./Components/Greeting"
import Profile from "./Components/Profile"
import StudentCard from "./Components/StudentCard"
import RestaurantCard from "./Components/RestaurantCard"
import WeatherCard from "./Components/WeatherCard"
import JobCard from "./Components/JobCard"
import StudentList from "./Components/StudentList"

import './App.css'

const App = () => {

  const company = {
    Name: "Google",
    Location: "USA",
    Employees: 180000,
    CEO: "Sundar Pichai"
  }

  const students = [
    {
      Name: "Nandini",
      Age: 20,
      Course: "React"
    },
    {
      Name: "Rahul",
      Age: 21,
      Course: "Python"
    },
    {
      Name: "Siva",
      Age: 22,
      Course: "Java"
    }
  ]

  return (
    <div className="container">

      {/* Task 1 */}
      <Student
        Name="Nandini"
        Age={20}
        Course="Computer Science"
      />

      <Student
        Name="Rahul"
        Age={21}
        Course="React JS"
      />

      
      <EmployeeCard
        Name="Siva"
        Designation="Developer"
        Salary={20000}
        Department="IT"
        Experience={6}
      />

      <EmployeeCard
        Name="Ravi"
        Designation="Tester"
        Salary={25000}
        Department="CSE"
        Experience={8}
      />

      
      <ProductCard
        Name="Laptop"
        Price={65000}
        OnSale={true}
      />

      <ProductCard
        Name="Mobile"
        Price={25000}
        OnSale={false}
      />

      <ProductCard
        Name="Smart Watch"
        Price={8000}
        OnSale={true}
      />

      <ProductCard
        Name="Headphones"
        Price={2500}
        OnSale={false}
      />

      <ProductCard
        Name="Camera"
        Price={55000}
        OnSale={true}
      />

      
      <MovieCard
        Title="Bahubali"
        Poster="https://via.placeholder.com/150"
        Rating={9.2}
        Genre="Action"
      />

    
      <BookCard
        Title="Story"
        Author="Prabha"
        Price={150}
        Category="Horror"
      />

      <BookCard
        Title="Java Basics"
        Author="James"
        Price={500}
        Category="Programming"
      />

      
      <CourseCard
        Course="React JS"
        Trainer="Prabha"
        Duration="3 Months"
        Fee={10000}
        SeatsFull={true}
      />

      <ProfileCard
        Image="https://via.placeholder.com/120"
        Name="Nandini"
        Role="Software Engineer"
        Location="Hyderabad"
        Verified={true}
      />

      
      <StudentList Students={students} />

    
      <Company Company={company} />

      <Button Text="Click Me" />

      <Login />

      
      <Stock />

      
      <Result />

      
      <Age />

    
      <Premium />

      <Discount />

      <Status />

     
      <Dashboard />

     
      <Greeting />

      
      <Profile />

   
      <StudentCard
        Name="Nandini"
        Marks={95}
        Attendance={90}
      />

      <StudentCard
        Name="Rahul"
        Marks={80}
        Attendance={70}
      />

      
      <RestaurantCard
        Name="Pizza Hut"
        IsOpen={true}
      />

      <RestaurantCard
        Name="KFC"
        IsOpen={false}
      />

     
      <WeatherCard Weather="Sunny" />
      <WeatherCard Weather="Rainy" />
      <WeatherCard Weather="Cloudy" />


      <JobCard
        Company="Google"
        Type="Remote"
      />

      <JobCard
        Company="Infosys"
        Type="On-site"
      />

    </div>
  )
}

export default App