import { model } from "@medusajs/framework/utils"

const Car = model.define("car", {
  id: model.id().primaryKey(),
  color: model.text(),
  plate: model.text(),
  model: model.text(),
  brand: model.text(),

  // pensé en cambiar este nombre aunque en la prueba decía "year",
  // porque en un momento pensé que se refería a un año
  // específico, pero luego me di cuenta de que se refería
  // al año del modelo del carro, así que pensé cambiarlo a "car_year"
  // para evitar confusiones, pero al final decidí apegarme a las instrucciones
  // de la prueba
  year: model.number(),
  customer_id: model.text().nullable(), // Relación opcional

})

export default Car