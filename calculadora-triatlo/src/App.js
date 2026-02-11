import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import { InputGroup, Form, FloatingLabel } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSwimmer, faBicycle, faRunning, faClock } from '@fortawesome/free-solid-svg-icons';
import logo from './logo.png';

const App = () => {
  const [swimDistance, setSwimDistance] = useState(0);
  const [bikeDistance, setBikeDistance] = useState(0);
  const [runDistance, setRunDistance] = useState(0);

  const [swimTime, setSwimTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [T1, setT1Time] = useState({ minutes: 0, seconds: 0 });
  const [bikeTime, setBikeTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [T2, setT2Time] = useState({ minutes: 0, seconds: 0 });
  const [runTime, setRunTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

  const [performedSwimTime, setPerformedSwimTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [performedT1Time, setPerformedT1Time] = useState({ minutes: 0, seconds: 0 });
  const [performedBikeTime, setPerformedBikeTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [performedT2Time, setPerformedT2Time] = useState({ minutes: 0, seconds: 0 });
  const [performedRunTime, setPerformedRunTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

  const [swimPace, setSwimPace] = useState({ minutes: 0, seconds: 0 });
  const [bikePace, setBikePace] = useState({ speed: 0 });
  const [runPace, setRunPace] = useState({ minutes: 0, seconds: 0 });

  const [selectedDistance, setSelectedDistance] = useState(null);
  const [totalTime, setTotalTime] = useState('');
  const [performedTotalTime, setPerformedTotalTime] = useState('');
  const [inputMode, setInputMode] = useState('time'); // 'time' or 'pace'

  const distances = {
    sprint: { swim: 750, bike: 20000, run: 5000 },
    olímpico: { swim: 1500, bike: 40000, run: 10000 },
    metade: { swim: 1900, bike: 90000, run: 21000 },
    ironman: { swim: 3800, bike: 180000, run: 42195 },
  };


  const resetInputs = () => {
    setPerformedSwimTime({ hours: 0, minutes: 0, seconds: 0 });
    setPerformedT1Time({ minutes: 0, seconds: 0 });
    setPerformedBikeTime({ hours: 0, minutes: 0, seconds: 0 });
    setPerformedT2Time({ minutes: 0, seconds: 0 });
    setPerformedRunTime({ hours: 0, minutes: 0, seconds: 0 });
  };


  const handleDistanceClick = (type) => {
    setSwimDistance(distances[type].swim);
    setBikeDistance(distances[type].bike);
    setRunDistance(distances[type].run);
    setSelectedDistance(type);
  };

  const handleInputChange = (event, setter) => {
    const { name, value } = event.target;
    const parsedValue = parseInt(value, 10);
    if (parsedValue >= 0 && parsedValue<60) {
      setter((prev) => ({
        ...prev,
        [name]: parsedValue,
      }));
    }
  };

  const handleDistanceChange = (setter) => (event) => {
    const value = parseInt(event.target.value, 10);
    if (value >= 0) {
      setter(value);
    }
  };

  const calculateTimeFromPace = useCallback((distance, pace) => {
    const paceInSeconds = parseInt(pace.minutes) * 60 + parseInt(pace.seconds);
    return (distance / 100) * paceInSeconds;
  }, []);

  const calculatePaceFromTime = useCallback((distance, time) => {
    const timeInSeconds = parseInt(time.hours) * 3600 + parseInt(time.minutes) * 60 + parseInt(time.seconds);
    const paceInSeconds = timeInSeconds / (distance / 100);
    return {
      minutes: Math.floor(paceInSeconds / 60),
      seconds: Math.floor(paceInSeconds % 60),
    };
  }, []);

  const calculateTotalTimeInSeconds = useCallback(() => {
    const swimTimeInSeconds = parseInt(swimTime.hours) * 3600 + parseInt(swimTime.minutes) * 60 + parseInt(swimTime.seconds);
    const T1InSeconds = parseInt(T1.minutes) * 60 + parseInt(T1.seconds);
    const bikeTimeInSeconds = parseInt(bikeTime.hours) * 3600 + parseInt(bikeTime.minutes) * 60 + parseInt(bikeTime.seconds);
    const T2InSeconds = parseInt(T2.minutes) * 60 + parseInt(T2.seconds);
    const runTimeInSeconds = parseInt(runTime.hours) * 3600 + parseInt(runTime.minutes) * 60 + parseInt(runTime.seconds);

    return swimTimeInSeconds + T1InSeconds + bikeTimeInSeconds + T2InSeconds + runTimeInSeconds;
  }, [swimTime, T1, bikeTime, T2, runTime]);

  const calculatePerformedTotalTimeInSeconds = useCallback(() => {
    const swimTimeInSeconds = parseInt(performedSwimTime.hours) * 3600 + parseInt(performedSwimTime.minutes) * 60 + parseInt(performedSwimTime.seconds);
    const T1InSeconds = parseInt(performedT1Time.minutes) * 60 + parseInt(performedT1Time.seconds);
    const bikeTimeInSeconds = parseInt(performedBikeTime.hours) * 3600 + parseInt(performedBikeTime.minutes) * 60 + parseInt(performedBikeTime.seconds);
    const T2InSeconds = parseInt(performedT2Time.minutes) * 60 + parseInt(performedT2Time.seconds);
    const runTimeInSeconds = parseInt(performedRunTime.hours) * 3600 + parseInt(performedRunTime.minutes) * 60 + parseInt(performedRunTime.seconds);

    return swimTimeInSeconds + T1InSeconds + bikeTimeInSeconds + T2InSeconds + runTimeInSeconds;
  }, [performedSwimTime, performedT1Time, performedBikeTime, performedT2Time, performedRunTime]);

  const updateTotalTime = useCallback(() => {
    const totalTimeInSeconds = calculateTotalTimeInSeconds();
    const totalHours = Math.floor(totalTimeInSeconds / 3600);
    const totalMinutes = Math.floor((totalTimeInSeconds % 3600) / 60);
    const totalSeconds = Math.floor(totalTimeInSeconds % 60);
    setTotalTime(`${totalHours}h ${totalMinutes}m ${totalSeconds}s`);
  }, [calculateTotalTimeInSeconds]);

  const updatePerformedTotalTime = useCallback(() => {
    const totalTimeInSeconds = calculatePerformedTotalTimeInSeconds();
    const totalHours = Math.floor(totalTimeInSeconds / 3600);
    const totalMinutes = Math.floor((totalTimeInSeconds % 3600) / 60);
    const totalSeconds = Math.floor(totalTimeInSeconds % 60);
    setPerformedTotalTime(`${totalHours}h ${totalMinutes}m ${totalSeconds}s`);
  }, [calculatePerformedTotalTimeInSeconds]);

  const updateTimesFromPaces = useCallback(() => {
    if (swimDistance && (swimPace.minutes || swimPace.seconds)) {
      const swimTimeInSeconds = calculateTimeFromPace(swimDistance, swimPace);
      setSwimTime({
        hours: Math.floor(swimTimeInSeconds / 3600),
        minutes: Math.floor((swimTimeInSeconds % 3600) / 60),
        seconds: Math.floor(swimTimeInSeconds % 60),
      });
    }

    if (bikeDistance && bikePace.speed) {
      const bikeTimeInSeconds = (bikeDistance / 1000) / bikePace.speed * 3600;
      setBikeTime({
        hours: Math.floor(bikeTimeInSeconds / 3600),
        minutes: Math.floor((bikeTimeInSeconds % 3600) / 60),
        seconds: Math.floor(bikeTimeInSeconds % 60),
      });
    }

    if (runDistance && (runPace.minutes || runPace.seconds)) {
      const runTimeInSeconds = calculateTimeFromPace(runDistance / 10, runPace);
      setRunTime({
        hours: Math.floor(runTimeInSeconds / 3600),
        minutes: Math.floor((runTimeInSeconds % 3600) / 60),
        seconds: Math.floor(runTimeInSeconds % 60),
      });
    }

    updateTotalTime();
  }, [swimDistance, swimPace, bikeDistance, bikePace, runDistance, runPace, calculateTimeFromPace, updateTotalTime]);

  const updatePacesFromTimes = useCallback(() => {
    if (swimDistance && (swimTime.hours || swimTime.minutes || swimTime.seconds)) {
      const swimPace = calculatePaceFromTime(swimDistance, swimTime);
      setSwimPace(swimPace);
    }

    if (bikeDistance && (bikeTime.hours || bikeTime.minutes || bikeTime.seconds)) {
      const bikeTimeInSeconds = parseInt(bikeTime.hours) * 3600 + parseInt(bikeTime.minutes) * 60 + parseInt(bikeTime.seconds);
      const bikeSpeed = (bikeDistance / 1000) / (bikeTimeInSeconds / 3600);
      setBikePace({ speed: bikeSpeed });
    }

    if (runDistance && (runTime.hours || runTime.minutes || runTime.seconds)) {
      const runPace = calculatePaceFromTime(runDistance / 10, runTime);
      setRunPace(runPace);
    }

    updateTotalTime();
  }, [swimDistance, swimTime, bikeDistance, bikeTime, runDistance, runTime, calculatePaceFromTime, updateTotalTime]);

  useEffect(() => {
    if (inputMode === 'time') {
      updatePacesFromTimes();
    } else {
      updateTimesFromPaces();
    }
  }, [swimDistance, bikeDistance, runDistance, swimTime, bikeTime, runTime, swimPace, bikePace, runPace, inputMode, updatePacesFromTimes, updateTimesFromPaces]);

  useEffect(() => {
    updatePerformedTotalTime();
  }, [performedSwimTime, performedT1Time, performedBikeTime, performedT2Time, performedRunTime, updatePerformedTotalTime]);

  const handleToggleInputMode = () => {
    setInputMode((prevMode) => (prevMode === 'time' ? 'pace' : 'time'));
  };

  const calculateGap = (plannedTime, performedTime) => {
    const plannedInSeconds = (parseInt(plannedTime.hours || 0) * 3600) +
                             (parseInt(plannedTime.minutes) * 60) + 
                             (parseInt(plannedTime.seconds) || 0);
    const performedInSeconds = (parseInt(performedTime.hours || 0) * 3600) +
                               (parseInt(performedTime.minutes) * 60) + 
                               (parseInt(performedTime.seconds) || 0);
    const gapInSeconds = Math.abs(performedInSeconds - plannedInSeconds);

    const hours = Math.floor(gapInSeconds / 3600);
    const minutes = Math.floor((gapInSeconds % 3600) / 60);
    const seconds = Math.floor(gapInSeconds % 60);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const getColor = (plannedTime, performedTime) => {
    const plannedInSeconds = (parseInt(plannedTime.hours || 0) * 3600) +
                             (parseInt(plannedTime.minutes) * 60) + 
                             (parseInt(plannedTime.seconds) || 0);
    const performedInSeconds = (parseInt(performedTime.hours || 0) * 3600) +
                               (parseInt(performedTime.minutes) * 60) + 
                               (parseInt(performedTime.seconds) || 0);
    if (performedInSeconds === plannedInSeconds) {
      return 'default';
    }
    return performedInSeconds <= plannedInSeconds ? 'green' : 'red';
  };

  const getStyle = (plannedTime, performedTime) => {
    const color = getColor(plannedTime, performedTime);
    return color === 'default' ? {} : { borderColor: color };
  };

  return (
    <div className="container">
      <div className="d-flex align-items-center mt-5">
        <img src={logo} alt="Logo" className="logo" />
        <h1 className="ml-3">Calculadora para Triatlo</h1>
      </div>
      
      <h3>Introduzir Distância</h3>
      <div className="btn-group mb-3">
        {Object.keys(distances).map((type) => (
          <button
            key={type}
            className={`btn ${selectedDistance === type ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleDistanceClick(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faSwimmer} className="mr-2" /> Natação
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingSwimDistance" label="Metros">
            <Form.Control
              type="number"
              value={swimDistance}
              onChange={handleDistanceChange(setSwimDistance)}
            />
          </FloatingLabel>
        </InputGroup>
      </div>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faBicycle} className="mr-2" /> Bicicleta
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingBikeDistance" label="Metros">
            <Form.Control
              type="number"
              value={bikeDistance}
              onChange={handleDistanceChange(setBikeDistance)}
            />
          </FloatingLabel>
        </InputGroup>
      </div>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faRunning} className="mr-2" /> Corrida
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingRunDistance" label="Metros">
            <Form.Control
              type="number"
              value={runDistance}
              onChange={handleDistanceChange(setRunDistance)}
            />
          </FloatingLabel>
        </InputGroup>
      </div><br/>

      <h3>Selecionar modo</h3>
      <button className="btn btn-info mb-3" onClick={handleToggleInputMode}>
        {inputMode === 'time' ? 'Mudar para entrada de ritmo' : 'Mudar para entrada de tempo'}
      </button>
      
      {inputMode === 'time' ? (
        <>
          <h3>Introduzir Tempo Projetado</h3>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faSwimmer} className="mr-2" /> Natação
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingSwimHours" label="Horas" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="hours"
                  value={swimTime.hours}
                  onChange={(e) => handleInputChange(e, setSwimTime)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingSwimMinutes" label="Minutos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="minutes"
                  value={swimTime.minutes}
                  onChange={(e) => handleInputChange(e, setSwimTime)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingSwimSeconds" label="Segundos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="seconds"
                  value={swimTime.seconds}
                  onChange={(e) => handleInputChange(e, setSwimTime)}
                />
              </FloatingLabel>
            </InputGroup>
          </div>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faClock} className="mr-2" /> Transição 1
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingT1Minutes" label="Minutos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="minutes"
                  value={T1.minutes}
                  onChange={(e) => handleInputChange(e, setT1Time)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingT1Seconds" label="Segundos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="seconds"
                  value={T1.seconds}
                  onChange={(e) => handleInputChange(e, setT1Time)}
                />
              </FloatingLabel>
            </InputGroup>
          </div>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faBicycle} className="mr-2" /> Bicicleta
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingBikeHours" label="Horas" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="hours"
                  value={bikeTime.hours}
                  onChange={(e) => handleInputChange(e, setBikeTime)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingBikeMinutes" label="Minutos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="minutes"
                  value={bikeTime.minutes}
                  onChange={(e) => handleInputChange(e, setBikeTime)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingBikeSeconds" label="Segundos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="seconds"
                  value={bikeTime.seconds}
                  onChange={(e) => handleInputChange(e, setBikeTime)}
                />
              </FloatingLabel>
            </InputGroup>
          </div>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faClock} className="mr-2" /> Transição 2
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingT2Minutes" label="Minutos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="minutes"
                  value={T2.minutes}
                  onChange={(e) => handleInputChange(e, setT2Time)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingT2Seconds" label="Segundos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="seconds"
                  value={T2.seconds}
                  onChange={(e) => handleInputChange(e, setT2Time)}
                />
              </FloatingLabel>
            </InputGroup>
          </div>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faRunning} className="mr-2" /> Corrida
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingRunHours" label="Horas" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="hours"
                  value={runTime.hours}
                  onChange={(e) => handleInputChange(e, setRunTime)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingRunMinutes" label="Minutos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="minutes"
                  value={runTime.minutes}
                  onChange={(e) => handleInputChange(e, setRunTime)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingRunSeconds" label="Segundos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="seconds"
                  value={runTime.seconds}
                  onChange={(e) => handleInputChange(e, setRunTime)}
                />
              </FloatingLabel>
            </InputGroup>
          </div><br/>
        </>
      ) : (
        <>
          <h3>Introduzir Ritmo</h3>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faSwimmer} className="mr-2" /> Natação
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingSwimPaceMinutes" label="Minutos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="minutes"
                  value={swimPace.minutes}
                  onChange={(e) => handleInputChange(e, setSwimPace)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingSwimPaceSeconds" label="Segundos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="seconds"
                  value={swimPace.seconds}
                  onChange={(e) => handleInputChange(e, setSwimPace)}
                />
              </FloatingLabel>
              <InputGroup.Text>/100 metros</InputGroup.Text>
            </InputGroup>
          </div>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faBicycle} className="mr-2" /> Bicicleta
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingBikeSpeed" label="Km/h" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="speed"
                  value={bikePace.speed}
                  onChange={(e) => handleInputChange(e, setBikePace)}
                />
              </FloatingLabel>
            </InputGroup>
          </div>
          <div className="form-group">
            <label>
              <FontAwesomeIcon icon={faRunning} className="mr-2" /> Corrida
            </label>
            <InputGroup>
              <FloatingLabel controlId="floatingRunPaceMinutes" label="Minutos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="minutes"
                  value={runPace.minutes}
                  onChange={(e) => handleInputChange(e, setRunPace)}
                />
              </FloatingLabel>
              <FloatingLabel controlId="floatingRunPaceSeconds" label="Segundos" className="mr-2 mb-3">
                <Form.Control
                  type="number"
                  name="seconds"
                  value={runPace.seconds}
                  onChange={(e) => handleInputChange(e, setRunPace)}
                />
              </FloatingLabel>
              <InputGroup.Text>Minutos/Km</InputGroup.Text>
            </InputGroup>
          </div><br/>
        </>
      )}
      
      <h3>Introduzir Tempo Realizado</h3>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faSwimmer} className="mr-2" /> Natação
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingPerformedSwimHours" label="Horas" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="hours"
              value={performedSwimTime.hours}
              onChange={(e) => handleInputChange(e, setPerformedSwimTime)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedSwimMinutes" label="Minutos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="minutes"
              max="59"
              value={performedSwimTime.minutes}
              onChange={(e) => handleInputChange(e, setPerformedSwimTime)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedSwimSeconds" label="Segundos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="seconds"
              value={performedSwimTime.seconds}
              onChange={(e) => handleInputChange(e, setPerformedSwimTime)}
            />
          </FloatingLabel>
        </InputGroup>
      </div>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faClock} className="mr-2" /> Transição 1
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingPerformedT1Minutes" label="Minutos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="minutes"
              value={performedT1Time.minutes}
              onChange={(e) => handleInputChange(e, setPerformedT1Time)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedT1Seconds" label="Segundos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="seconds"
              value={performedT1Time.seconds}
              onChange={(e) => handleInputChange(e, setPerformedT1Time)}
            />
          </FloatingLabel>
        </InputGroup>
      </div>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faBicycle} className="mr-2" /> Bicicleta
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingPerformedBikeHours" label="Horas" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="hours"
              value={performedBikeTime.hours}
              onChange={(e) => handleInputChange(e, setPerformedBikeTime)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedBikeMinutes" label="Minutos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="minutes"
              value={performedBikeTime.minutes}
              onChange={(e) => handleInputChange(e, setPerformedBikeTime)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedBikeSeconds" label="Segundos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="seconds"
              value={performedBikeTime.seconds}
              onChange={(e) => handleInputChange(e, setPerformedBikeTime)}
            />
          </FloatingLabel>
        </InputGroup>
      </div>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faClock} className="mr-2" /> Transição 2
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingPerformedT2Minutes" label="Minutos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="minutes"
              value={performedT2Time.minutes}
              onChange={(e) => handleInputChange(e, setPerformedT2Time)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedT2Seconds" label="Segundos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="seconds"
              value={performedT2Time.seconds}
              onChange={(e) => handleInputChange(e, setPerformedT2Time)}
            />
          </FloatingLabel>
        </InputGroup>
      </div>
      <div className="form-group">
        <label>
          <FontAwesomeIcon icon={faRunning} className="mr-2" /> Corrida
        </label>
        <InputGroup>
          <FloatingLabel controlId="floatingPerformedRunHours" label="Horas" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="hours"
              value={performedRunTime.hours}
              onChange={(e) => handleInputChange(e, setPerformedRunTime)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedRunMinutes" label="Minutos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="minutes"
              value={performedRunTime.minutes}
              onChange={(e) => handleInputChange(e, setPerformedRunTime)}
            />
          </FloatingLabel>
          <FloatingLabel controlId="floatingPerformedRunSeconds" label="Segundos" className="mr-2 mb-3">
            <Form.Control
              type="number"
              name="seconds"
              value={performedRunTime.seconds}
              onChange={(e) => handleInputChange(e, setPerformedRunTime)}
            />
          </FloatingLabel>
        </InputGroup>
            <button className="btn btn-info mb-3" onClick={resetInputs}>Reset de Tempos Realizados</button>
      </div><br/>

      <h3>Tempo Total</h3>
      <div className="form-group">
	  <InputGroup>
		<FloatingLabel controlId="floatingPerformedRunHours" label="Projetado" className="mr-2 mb-3">
            <Form.Control type="text" className="form-control" value={totalTime} readOnly />
        </FloatingLabel>
		<FloatingLabel controlId="floatingPerformedRunHours" label="Realizado" className="mr-2 mb-3">
            <Form.Control type="text" className="form-control" value={performedTotalTime} readOnly />
        </FloatingLabel>
	  </InputGroup>
      </div><br/>

      <h3>Diferenças</h3>
      <div className="form-group">
		<FloatingLabel controlId="floatingPerformedRunHours" label="Natação" className="mr-2 mb-3">
            <Form.Control 
              type="text" 
              className="form-control" 
              value={calculateGap(swimTime, performedSwimTime)} 
              readOnly 
              style={getStyle(swimTime, performedSwimTime)}
            />
        </FloatingLabel>
		<FloatingLabel controlId="floatingPerformedRunHours" label="Transição 1" className="mr-2 mb-3">
            <Form.Control 
              type="text" 
              className="form-control" 
              value={calculateGap(T1, performedT1Time)} 
              readOnly 
              style={getStyle(T1, performedT1Time)}
            />
        </FloatingLabel>
		<FloatingLabel controlId="floatingPerformedRunHours" label="Bicicleta" className="mr-2 mb-3">
            <Form.Control 
              type="text" 
              className="form-control" 
              value={calculateGap(bikeTime, performedBikeTime)} 
              readOnly 
              style={getStyle(bikeTime, performedBikeTime)}
            />
        </FloatingLabel>
		<FloatingLabel controlId="floatingPerformedRunHours" label="Transição 2" className="mr-2 mb-3">
            <Form.Control 
              type="text" 
              className="form-control" 
              value={calculateGap(T2, performedT2Time)} 
              readOnly 
              style={getStyle(T2, performedT2Time)}
            />
        </FloatingLabel>
		<FloatingLabel controlId="floatingPerformedRunHours" label="Corrida" className="mr-2 mb-3">
            <Form.Control 
              type="text" 
              className="form-control" 
              value={calculateGap(runTime, performedRunTime)} 
              readOnly 
              style={getStyle(runTime, performedRunTime)}
            />
        </FloatingLabel>
      </div>
      <ul>
        <li><span style={{ color: 'green' }}>Verde:</span> Tempo realizado é melhor que o tempo projetado.</li>
        <li><span style={{ color: 'red' }}>Vermelho:</span> Tempo realizado é pior que o tempo projetado.</li>
      </ul>
    </div>
  );
};

export default App;
