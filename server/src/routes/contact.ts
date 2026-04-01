import { Router, Request, Response } from 'express';
import { Message } from '../models/Message.js';
import { validateContact } from '../middleware/validation.js';

const router = Router();

// POST - Create a new contact message
router.post('/', validateContact, async (req: Request, res: Response) => {
  try {
    const data = (req as any).validatedData;

    console.log('[v0] Creating new contact message:', data);

    const message = new Message({
      name: data.name,
      email: data.email,
      message: data.message,
    });

    await message.save();

    console.log('[v0] Message saved successfully:', message._id);

    return res.status(201).json({
      success: true,
      message: 'Message received successfully',
      data: {
        id: message._id,
        name: message.name,
        email: message.email,
        createdAt: message.createdAt,
      },
    });
  } catch (error) {
    console.error('[v0] Error saving message:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to save message',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// GET - Retrieve all messages (admin only)
router.get('/', async (req: Request, res: Response) => {
  try {
    console.log('[v0] Fetching all messages');

    const messages = await Message.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: messages.length,
      data: messages,
    });
  } catch (error) {
    console.error('[v0] Error fetching messages:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch messages',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// GET - Get single message by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    console.log('[v0] Fetching message with ID:', id);

    const message = await Message.findById(id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    console.error('[v0] Error fetching message:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch message',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// DELETE - Delete a message by ID
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    console.log('[v0] Deleting message with ID:', id);

    const message = await Message.findByIdAndDelete(id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Message deleted successfully',
    });
  } catch (error) {
    console.error('[v0] Error deleting message:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to delete message',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
