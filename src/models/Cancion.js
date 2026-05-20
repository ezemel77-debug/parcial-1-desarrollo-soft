import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Cancion = sequelize.define('Cancion', {
  titulo: { 
    type: DataTypes.STRING, 
    allowNull: true 
  },
  duracion: { 
    type: DataTypes.INTEGER,
    validate: { min: 0 } 
  }
});

export default Cancion;