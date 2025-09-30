import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { Box, Typography, Paper, Button } from '@mui/material';
import TaskCard from './TaskCard.jsx';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const Column = ({ id, title, tasks, onAddTask, onDelete, onCardClick }) => {
    const { setNodeRef } = useDroppable({ id });

    return (
        <Paper
            elevation={2}
            sx={{
                width: 350,
                display: 'flex',
                flexDirection: 'column',
                maxHeight: '85vh',
                padding: 2,
                margin: 2,
                backgroundColor: '#f4f5f7',
                borderRadius: '8px',
            }}
        >
            <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', textAlign: 'center' }}>
                {title}
            </Typography>

            <Box sx={{ overflowY: 'auto', flexGrow: 1 }}>
                <SortableContext
                    id={id}
                    items={tasks.map(t => t.id)}
                    strategy={verticalListSortingStrategy}
                >
                    <Box ref={setNodeRef}>
                        {tasks.map(task => (
                            <TaskCard key={task.id} task={task} onDelete={onDelete} onCardClick={onCardClick} />
                        ))}
                    </Box>
                </SortableContext>
            </Box>


            {id === 'open' && (
                <Button
                    variant="contained"
                    startIcon={<AddCircleOutlineIcon />}
                    onClick={onAddTask}
                    sx={{
                        mt: 2,
                        backgroundColor: 'rgba(9, 30, 66, 0.04)',
                        color: '#172B4D',
                        fontWeight: 'bold',
                        '&:hover': {
                            backgroundColor: 'rgba(9, 30, 66, 0.08)',
                        },
                    }}
                >
                    Añadir Tarea
                </Button>
            )}
        </Paper>
    );
};

export default Column;