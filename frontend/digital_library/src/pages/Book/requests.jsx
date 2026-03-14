import { useEffect, useState } from 'react';
import axios from '../../utils/axiosInstance';

import { toast } from 'react-toastify';
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';

import './requests.css';

const Requests = () => {
  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);

  const getAllRequests = async () => {
    try {
      const inRes = await axios.get('/book/requests/incoming');
      const outRes = await axios.get('/book/requests/outgoing');

      setIncoming(inRes.data);
      setOutgoing(outRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      getAllRequests();
    }
  }, []);

  const onAccept = async bookId => {
    try {
      await axios.patch(`/book/${bookId}/accept`);
      toast.success('Request accepted');
      getAllRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Accept failed');
    }
  };

  const onReject = async bookId => {
    try {
      await axios.patch(`/book/${bookId}/reject`);
      toast.success('Request rejected');
      getAllRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Reject failed');
    }
  };

  const confirmAccept = bookId => {
    confirmAlert({
      title: 'Accept Request',
      message: 'Are you sure you want to accept this request?',
      buttons: [
        {
          label: 'Yes',
          onClick: () => onAccept(bookId),
        },
        {
          label: 'No',
        },
      ],
    });
  };

  const confirmReject = bookId => {
    confirmAlert({
      title: 'Reject Request',
      message: 'Are you sure you want to reject this request?',
      buttons: [
        {
          label: 'Yes',
          onClick: () => onReject(bookId),
        },
        {
          label: 'No',
        },
      ],
    });
  };

  return (
    <>
      <div className="requests-container">
        {/* Incoming Requests */}
        <section>
          <h2>📥 Incoming Requests</h2>

          {incoming.length === 0 && <p>No incoming requests</p>}

          {incoming.map(book => (
            <div className="request-card" key={book._id}>
              <div>
                <h4>{book.title}</h4>
                <p>Requested by: {book.requestedBy?.name}</p>
              </div>

              <div className="actions">
                <button
                  className="accept"
                  onClick={() => confirmAccept(book._id)}
                >
                  Accept
                </button>
                <button
                  className="reject"
                  onClick={() => confirmReject(book._id)}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Outgoing Requests */}
        <section>
          <h2>📤 My Requests</h2>

          {outgoing.length === 0 && <p>No outgoing requests</p>}

          {outgoing.map(book => (
            <div className="request-card" key={book._id}>
              <div>
                <h4>{book.title}</h4>
                <p>Status: {book.status}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
};

export default Requests;
