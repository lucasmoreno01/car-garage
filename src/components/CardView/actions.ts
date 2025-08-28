import React from "react";
import { fetchGetCarData } from "../../api/getCars";
import { CarModel } from "./props";

export const loadCarData = async (
  id: number,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  const response = await fetchGetCarData(id);
  try {
    if (response) {
      setCarData(response);
    }
  } catch (e) {
    console.error("erro ao buscar dados", e);
    setCarData(null);
  }
};

export const handlePreviousItem = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  try {
    let response = null;

    if (carData && carData.id > 1) {
      response = await fetchGetCarData(carData.id - 1);
    }

    if (response) {
      setCarData(response);
    }
  } catch (e) {
    console.error("Erro ao buscar dados", e);
    setCarData(null);
  }
};

export const handleNextItem = async (
  carData: CarModel | null,
  setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
  try {
    let response = null;

    if (carData && carData.id < 10) {
      response = await fetchGetCarData(carData.id + 1);
    }

    if (response) {
      setCarData(response);
    }
  } catch (e) {
    console.error("Erro ao buscar dados", e);
    setCarData(null);
  }
};
