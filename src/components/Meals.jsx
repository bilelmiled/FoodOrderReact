import React, { useEffect, useState } from "react";
import { fetchMeals } from "../http";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const requestConfig ={};

const Meals = () => {
  const {
    data: meals,
    isLoading,
    errorState,
  } = useHttp("http://localhost:3000/meals", requestConfig, []);



  if(isLoading)
  {
      return<p className=" center"> Fetching Meals</p>
  }
  if(errorState)
  {
    return <Error title="failed to fetch" message={errorState} />
  }

  return (
    <ul id="meals">
     
      {
        meals.map((meal) => <MealItem key={meal.id} meal={meal} />)}
    </ul>
  );
};

export default Meals;
