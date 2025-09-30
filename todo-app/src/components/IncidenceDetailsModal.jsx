import React, { useState, useEffect } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions, Typography, Box, Chip, Button,
    IconButton, TextField, FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import UpdateIcon from '@mui/icons-material/Update';
import EditIcon from '@mui/icons-material/Edit';

const priorityColors = {
    low: 'success',
    medium: 'warning',
    high: 'error',
};

const statusInfo = {
    open: { label: 'Abierto', color: 'info' },
    in_progress: { label: 'En Progreso', color: 'primary' },
    closed: { label: 'Cerrado', color: 'default' },
};

const IncidenceDetailsModal = ({ task, open, onClose, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false);

    const [editedTitle, setEditedTitle] = useState('');
    const [editedDescription, setEditedDescription] = useState('');
    const [editedPriority, setEditedPriority] = useState('medium');

    useEffect(() => {
        if (task) {
            setEditedTitle(task.title);
            setEditedDescription(task.description || '');
            setEditedPriority(task.priority);
        }
    }, [task]);

    if (!task) return null;
    const dateOptions = {
        year: 'numeric', month: 'long', day: 'numeric',
        hour: '2-digit', minute: '2-digit',
    };

    const handleSave = () => {
        const updatedData = {
            title: editedTitle,
            description: editedDescription,
            priority: editedPriority,
        };
        onClose()
        onUpdate(task.id, updatedData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditedTitle(task.title);
        setEditedDescription(task.description || '');
        setEditedPriority(task.priority);
        setIsEditing(false);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ m: 0, p: 2, fontWeight: 'bold' }}>
                {isEditing ? (
                    <TextField
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                        variant="standard"
                        fullWidth
                        autoFocus
                    />
                ) : (
                    task.title
                )}
                <IconButton>
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                {isEditing ? (
                    <TextField
                        value={editedDescription}
                        onChange={(e) => setEditedDescription(e.target.value)}
                        variant="outlined"
                        fullWidth
                        multiline
                        rows={4}
                        label="Descripción"
                        margin="normal"
                    />
                ) : (
                    <Typography gutterBottom variant="body1">
                        {task.description || "Esta tarea no tiene una descripción."}
                    </Typography>
                )}

                <Box sx={{ display: 'flex', gap: 2, my: 2 }}>
                    {isEditing ? (
                        <FormControl fullWidth>
                            <InputLabel>Prioridad</InputLabel>
                            <Select
                                value={editedPriority}
                                label="Prioridad"
                                onChange={(e) => setEditedPriority(e.target.value)}
                            >
                                <MenuItem value="low">Baja</MenuItem>
                                <MenuItem value="medium">Media</MenuItem>
                                <MenuItem value="high">Alta</MenuItem>
                            </Select>
                        </FormControl>
                    ) : (
                        <>
                            <Chip label={`Prioridad: ${task.priority}`} color={priorityColors[task.priority]} />
                            <Chip label={statusInfo[task.status].label} color={statusInfo[task.status].color} />
                        </>
                    )}
                </Box>

            </DialogContent>

            <DialogActions sx={{ p: '16px 24px' }}>
                {isEditing ? (
                    <>
                        <Button onClick={handleCancel}>Cancelar</Button>
                        <Button onClick={handleSave} variant="contained">Guardar</Button>
                    </>
                ) : (
                    <>
                        <Button onClick={() => setIsEditing(true)} startIcon={<EditIcon />}>
                            Editar
                        </Button>
                        <Button onClick={onClose}>Cerrar</Button>
                    </>
                )}
            </DialogActions>
        </Dialog>
    );
};

export default IncidenceDetailsModal;