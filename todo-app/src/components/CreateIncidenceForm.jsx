import React, { useState } from 'react';
import { TextField, Button, Box, Select, MenuItem, InputLabel, FormControl } from '@mui/material';

const CreateIncidenceForm = ({ onSubmit, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');

    const [titleError, setTitleError] = useState('');
    const [descriptionError, setDescriptionError] = useState('');

    const validateForm = () => {
        let isValid = true;
        if (title.length < 3) {
            setTitleError('El título debe tener al menos 3 caracteres.');
            isValid = false;
        } else {
            setTitleError('');
        }

        if (description && description.length < 3) {
            setDescriptionError('La descripción debe tener al menos 3 caracteres.');
            isValid = false;
        } else {
            setDescriptionError('');
        }

        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }

        onSubmit({
            title,
            description,
            priority,
            status: 'open',
        });
    };

    return (
        <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
                autoFocus
                margin="dense"
                id="title"
                label="Título de la Incidencia"
                type="text"
                fullWidth
                variant="outlined"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                error={!!titleError}
                helperText={titleError}
            />
            <TextField
                margin="dense"
                id="description"
                label="Descripción"
                type="text"
                fullWidth
                multiline
                rows={4}
                variant="outlined"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                error={!!descriptionError}
                helperText={descriptionError}
            />
            <FormControl fullWidth margin="dense">
                <InputLabel id="priority-label">Prioridad</InputLabel>
                <Select
                    labelId="priority-label"
                    id="priority"
                    value={priority}
                    label="Prioridad"
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <MenuItem value={'low'}>Baja</MenuItem>
                    <MenuItem value={'medium'}>Media</MenuItem>
                    <MenuItem value={'high'}>Alta</MenuItem>
                </Select>
            </FormControl>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Button onClick={onCancel} sx={{ mr: 1 }}>Cancelar</Button>
                <Button type="submit" variant="contained">Crear</Button>
            </Box>
        </Box>
    );
};

export default CreateIncidenceForm;