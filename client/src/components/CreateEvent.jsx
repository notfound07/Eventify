import React, { useState } from 'react';
const CreateEvent = () => {
  const [eventName, setEventName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  return (
    <div>
      <h2>Create Event</h2>
      <input type='text' placeholder='Event Name' value={eventName} onChange={(e) => setEventName(e.target.value)} />
      <textarea placeholder='Description' value={description} onChange={(e) => setDescription(e.target.value)} />
      <input type='date' value={date} onChange={(e) => setDate(e.target.value)} />
      <button>Create</button>
    </div>
  );
};
export default CreateEvent;
