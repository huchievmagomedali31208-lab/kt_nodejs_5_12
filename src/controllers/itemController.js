import Item from "../models/Item.js";
import fileService from "../services/fileService.js";

class ItemController {
    async createItem(req, res) {
        try {
            const {name, material, price, image, description} = req.body || {}
            let fileName = image || null

            if(req.files && req.files.image){
                fileName = await fileService.saveFile(req.files.image)
            }

            const newItem = await Item.create({
                name, material, price, image: fileName, description, userId: req.user._id
            })

            res.status(201).json(newItem)
        } catch (error) {
            if (error.name === "ValidationError") {
                return res.status(400).json({ message: error.message })
            }
            res.status(500).json({ message: "Ошибка при добавлении украшения: " + error.message })
        }
    }

    async getItems(req, res){
        try {
          const items = await Item.find()
          res.json(items)
        } catch (error) {
          res.status(500).json({ message: "Ошибка при получении украшений" })
        }
      }

      async getItem(req, res){
        try {
          const {id} = req.params
          const item = await Item.findById(id)

          if(!item){
            return res.status(404).json({ message: "Украшение не найдено" })
          }

          res.json(item)
        } catch (error) {
          if (error.name === "CastError") {
            return res.status(400).json({ message: "Неверный ID украшения" })
          }
          res.status(500).json({ message: "Не удалось найти украшение" })
        }
      }

      async patchItem(req, res){
        try {
          const {id} = req.params
          const item = await Item.findOne({_id: id, userId: req.user._id})

          if(!item){
            return res.status(404).json({ message: "Украшение не найдено" })
          }

          const {name, material, price, image, description} = req.body || {}

          if (name !== undefined) item.name = name
          if (material !== undefined) item.material = material
          if (price !== undefined) item.price = price
          if (image !== undefined) item.image = image
          if (description !== undefined) item.description = description

          if(req.files && req.files.image){
            item.image = await fileService.saveFile(req.files.image)
          }

          await item.save()
          res.json(item)
        } catch (error) {
          if (error.name === "CastError" || error.name === "ValidationError") {
            return res.status(400).json({ message: error.message })
          }
          res.status(500).json({ message: "Не удалось изменить украшение" })
        }
      }

      async deleteItem(req, res){
        try {
          const {id} = req.params
          const item = await Item.findOneAndDelete({_id: id, userId: req.user._id})

          if(!item){
            return res.status(404).json({ message: "Украшение не найдено" })
          }

          res.json({ message: "Украшение успешно удалено" })
        } catch (error) {
          if (error.name === "CastError") {
            return res.status(400).json({ message: "Неверный ID украшения" })
          }
          res.status(500).json({ message: "Ошибка при удалении украшения" })
        }
      }
}

export default new ItemController();
