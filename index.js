// Eliminar alumno - ESTÁ INCOMPLETO
app.delete('/alumno/:id', async (req, res) => {
    const id = req.params.id;
    // FALTA: lógica para eliminar el alumno
});

// DEBERÍA SER:
app.delete('/alumno/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const alumno = await Alumno.findByPk(id);
        
        if (!alumno) {
            return res.status(404).json({ error: 'Alumno no encontrado' });
        }
        
        await alumno.destroy();
        res.json({ message: 'Alumno eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar alumno' });
    }
});

