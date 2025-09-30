import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Paper, Typography, Box, Chip, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const priorityColors = {
    low: 'success',
    medium: 'warning',
    high: 'error',
};

const TaskCard = ({ task, onDelete, onCardClick }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        marginBottom: '10px'
    };

    const handleDeleteClick = (e) => {
        e.stopPropagation();
        onDelete(task.id);
    };

    const handleCardClick = () => {
        if (!isDragging) {
            onCardClick(task);
        }
    };

    return (
        <Paper
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            elevation={3}
            onMouseUp={handleCardClick}
            sx={{
                padding: 2,
                borderRadius: '8px',
                position: 'relative',
                cursor: 'pointer',
                '&:hover .delete-button': {
                    opacity: 1,
                },
            }}
        >
            <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>{task.title}</Typography>
            <Typography variant="body2" color="text.secondary">{task.description}</Typography>
            <Box sx={{ mt: 2 }}>
                <Chip label={task.priority} color={priorityColors[task.priority]} size="small" />
            </Box>
            <IconButton
                className="delete-button"
                aria-label="delete"
                onMouseDown={handleDeleteClick}
                sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    opacity: 0,
                    transition: 'opacity 0.2s',
                    backgroundColor: 'rgba(0,0,0,0.05)'
                }}
            >
                <DeleteIcon fontSize="small" />
            </IconButton>
        </Paper>
    );
};

export default TaskCard;