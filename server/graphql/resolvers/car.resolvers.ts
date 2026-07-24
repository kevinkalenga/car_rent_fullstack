import { createCar, getAllCars } from "../../controllers/car.controller"
import { CarInput } from "../../types/car.types";

// to get the access to the graphql http://localhost:4000/graphql
export const carResolvers = {
    Query: {
        getAllCars: async (parent: any) => await getAllCars()
    },

    Mutation: {
        createCar: async (_: any, {carInput}: {carInput: CarInput}) => {
            return await createCar(carInput);
        }
    }
}