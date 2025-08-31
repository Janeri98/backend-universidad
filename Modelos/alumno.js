const { DataTypes } = require('sequelize');
const sequelize = require('../Conexion/database');

const Alumno = sequelize.define('Alumno', {
  idAlumno: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombreAlumno: {
    type: DataTypes.STRING,
    allowNull: false
  },
  emailAlumno: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  cantidadClases: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'alumnos',
  timestamps: false
});

module.exports = Alumno;
