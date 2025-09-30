import React from 'react';
import { Box, TextField, FormControl, InputLabel, Select, MenuItem, Paper } from '@mui/material';

const FilterBar = ({ filters, onFilterChange }) => {
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        onFilterChange({ [name]: value });
    };
    return (
        <Paper elevation={2} sx={{ p: 2, mb: 3, display: 'flex', gap: 2, alignItems: 'center', backgroundColor: '#f9f9f9' }}>
            <TextField
                name="search"
                label="Buscar por título..."
                variant="outlined"
                size="small"
                fullWidth
                value={filters.search}
                onChange={handleInputChange}
            />
            <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Estado</InputLabel>
                <Select
                    name="status"
                    value={filters.status}
                    label="Estado"
                    onChange={handleInputChange}
                >
                    <MenuItem value=""><em>Todos</em></MenuItem>
                    <MenuItem value="open">Abierto</MenuItem>
                    <MenuItem value="in_progress">En Progreso</MenuItem>
                    <MenuItem value="closed">Cerrado</MenuItem>
                </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Prioridad</InputLabel>
                <Select
                    name="priority"
                    value={filters.priority}
                    label="Prioridad"
                    onChange={handleInputChange}
                >
                    <MenuItem value=""><em>Todos</em></MenuItem>
                    <MenuItem value="low">Baja</MenuItem>
                    <MenuItem value="medium">Media</MenuItem>
                    <MenuItem value="high">Alta</MenuItem>
                </Select>
            </FormControl>
        </Paper>
    );
};

export default FilterBar;