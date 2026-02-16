import '../SupplierRegistration/SupplierRegistration.css'
import { useEffect, useState, useRef } from 'react'
import axios from 'axios'
function SupplierRegistration() {
    const [type, setType] = useState(false)
    const [showSupplier, setShowSupplier] = useState(false)
    const [showSubcontractor, setShowSubcontractor] = useState(false)
    const [showCustomer, setShowCustomer] = useState(false)
    const [supplierType, setSupplierType] = useState('General')
    const [productionSupplier, setProductionSupplier] = useState(false)
    const [supCode, setSupCode] = useState('')
    const effectRan = useRef(false)
    const [countryArray, setCountryArray] = useState([])
    const [stateArray, setStateArray] = useState([])
    const [areaArray, setAreaArray] = useState([])
    const [companyAddressArray, setCompanyAddressArray] = useState([])
    const [organisationArray, setOrganisationArray] = useState([])
    const [organStatusArray, setOrganStatusArray] = useState([])
    const [serviceType, setServiceType] = useState([])
    const [currencyArray, setCurrencyArray] = useState([])
    const [partyType, setPartyType] = useState([])
    const [ledgerGroupArray, setLedgerGroupArray] = useState([])

    //Fields
    const [supplierName, setSupplierName] = useState('')
    const [contactPerson, setContactPerson] = useState('')
    const [contactNo, setContactNo] = useState('')
    const [email, setEmail] = useState('')
    const [website, setWebsite] = useState('')
    const [establishmentYear, setEstablishmentYear] = useState('')
    const [executiveName, setExecutiveName] = useState('')
    const [majorCustomer, setMajorCustomer] = useState('')
    const [companyAddress, setCompanyAddress] = useState('')
    const [countryId, setCountryId] = useState()
    const [stateId, setStateId] = useState()
    const [areaId, setAreaId] = useState()
    const [pinCode, setPinCode] = useState()
    const [totalCapInv, setTotalCapInv] = useState('')
    const [bankName, setBankName] = useState('')
    const [accountNo, setAccountNo] = useState('')
    const [Ifsc, setIfscCode] = useState('')
    const [companyAddressProofId, setCompanyAddressProofId] = useState()
    const [panCardNo, setPanCardNo] = useState('')
    const [OrganisationTypeId, setOrganisationTypeId] = useState()
    const [organisationStatus, setOrganisationStatus] = useState()
    const [serviceTypeId, setServiceTypeId] = useState()
    const [currencyTypeId, setCurrencyTypeId] = useState()
    const [creditPeriod, setCreditPeriod] = useState('')
    const [partyTypeId, setPartyTypeId] = useState()
    const [ledgerGroupId, setLedgerGroupId] = useState()
    const [machineryDetails, setMachineryDetails] = useState('')
    const [measuringIns, setMeasuringIns] = useState('')
    const [qualitySystem, setQualitySystem] = useState('')
    const [production, setProduction] = useState('')
    const [quality, setQuality] = useState('')
    const [others, setOthers] = useState('')
    const [total, setTotal] = useState('')
    const [weeklyHoliday, setWeeklyHoliday] = useState('')
    const [workingHours, setWorkingHours] = useState('')
    const [shiftDetails, setShiftDetails] = useState('')
    const [shiftTimings, setShiftTimings] = useState('')
    const [expansionPlan, setExpansionPlan] = useState('')
    const [sanctionPowerAvl, setSanctionPowerAvl] = useState('')
    const [standByPower, setStandByPower] = useState('')

    useEffect(() => {
        if (!effectRan.current) {
            loading()
            effectRan.current = true
        }
    }, [])

    const selectType = async (e, type) => {
        const checked = e.target.checked
        if (checked) {
            setType(true)
            if (type == 'supplier') {
                setShowSubcontractor(true)
                setShowCustomer(true)
                try {
                    const res = await axios.get("http://localhost:4000/Purchase/Master/supregSup")
                    const prefix = 'CRE'
                    const mid = '000000'
                    const last = String(res.data[0].nextSup)
                    const supcode = prefix + mid.slice(0, -(last.length)) + last
                    setSupCode(supcode)
                }
                catch (error) {
                    console.log(error);
                }
            }
            if (type == 'subcontractor') {
                setShowSupplier(true)
                setShowCustomer(true)
                try {
                    const res = await axios.get("http://localhost:4000/Purchase/Master/supregSub")
                    const prefix = 'SCO'
                    const mid = '000000'
                    const last = String(res.data[0][""])
                    const subcode = prefix + mid.slice(0, -(last.length)) + last
                    setSupCode(subcode)
                }
                catch (error) {
                    console.log(error);
                }
            }
            if (type == 'customer') {
                setShowSupplier(true)
                setShowSubcontractor(true)
                try {
                    const res = await axios.get("http://localhost:4000/Purchase/Master/supregCust")
                    const prefix = 'DRS'
                    const mid = '000000'
                    const last = String(res.data[0][""])
                    const custcode = prefix + mid.slice(0, -(last.length)) + last
                    setSupCode(custcode)
                }
                catch (error) {
                    console.log(error);
                }
            }
        }
        else {
            setType(false)
            setShowSupplier(false)
            setShowSubcontractor(false)
            setShowCustomer(false)
        }
    }
    function SupTyp(type) {
        setSupplierType(type)
        if (type === 'Production') {
            setProductionSupplier(true)
        }
        else {
            setProductionSupplier(false)
        }
    }
    const loading = async () => {
        const country = await axios.get("http://localhost:4000/Purchase/Master/supregCountry")
        setCountryArray(country.data)

        const companyaddress = await axios.get("http://localhost:4000/Purchase/Master/supregCompany")
        setCompanyAddressArray(companyaddress.data)

        const Organisation = await axios.get("http://localhost:4000/Purchase/Master/supregOrg")
        setOrganisationArray(Organisation.data)

        const OrganisationStatus = await axios.get("http://localhost:4000/Purchase/Master/supregOrgStatus")
        setOrganStatusArray(OrganisationStatus.data)

        const serviceType = await axios.get("http://localhost:4000/Purchase/Master/supregServiceType")
        setServiceType(serviceType.data)

        const currency = await axios.get("http://localhost:4000/Purchase/Master/supregCurrency")
        setCurrencyArray(currency.data)

        const PartyType = await axios.get("http://localhost:4000/Purchase/Master/supregPartyType")
        setPartyType(PartyType.data)

        const LedgerGroup = await axios.get("http://localhost:4000/Purchase/Master/supregLedger")
        setLedgerGroupArray(LedgerGroup.data)
    }

    const state = async (e) => {
        const selectedCountry = Number(e.target.value)
        setCountryId(selectedCountry)
        if (selectedCountry) {
            const res = await axios.get(`http://localhost:4000/Purchase/Master/supregState?countryid=${selectedCountry}`)
            setStateArray(res.data)
        }
    }
    const area = async (e) => {
        const selectedState = e.target.value
        setStateId(selectedState)
        if (selectedState) {
            const res = await axios.get(`http://localhost:4000/Purchase/Master/supregArea?stateid=${selectedState}`)
            setAreaArray(res.data)
        }
    }
    const areaID = (e) => {
        const AreaID = e.target.value
        setAreaId(AreaID)
    }
    const companyAddressfun = (e) => {
        setCompanyAddressProofId(e.target.value)
    }
    const OrganisationTypeFun = (e) => {
        setOrganisationTypeId(e.target.value)
    }
    const organisationStatusFun = (e) => {
        setOrganisationStatus(e.target.value)
    }
    const serviceTypeFun = (e) => {
        setServiceTypeId(e.target.value)
    }
    const currencyType = (e) => {
        setCurrencyTypeId(e.target.value)
    }
    const partyTypeFun = (e) => {
        setPartyTypeId(e.target.value)
    }
    const ledgerGroupFun = (e) => {
        setLedgerGroupId(e.target.value)
    }
    const upload = (event) => {
        const file = event.target.files[0]
        if (!file) return
        if (file.type !== "application/pdf") {
            alert("Please upload a PDF file only")
            return
        }
        const reader = new FileReader()
        console.log(reader);
        reader.readAsDataURL(file)
        reader.onload = () => {
            const baseString = reader.result.split(",")[1]
            console.log("base 64", baseString);
        }
        reader.onerror = (error) => {
            console.log(error);
        }
    }

    const save = () => {
        console.log(machineryDetails, 'machineryDetails');
        console.log(measuringIns, 'measuringIns');
        console.log(qualitySystem, 'qualitySystem');
        console.log(production, 'production');
        console.log(quality, 'quality');
        console.log(others, 'others');
        console.log(total, 'total');
        console.log(weeklyHoliday, 'weeklyHoliday');                     
        console.log(workingHours, 'workingHours');
        console.log(shiftDetails, 'shiftDetails');
        console.log(shiftTimings, 'shiftTimings');
        console.log(expansionPlan, 'expansionPlan');
        console.log(sanctionPowerAvl, 'sanctionPowerAvl');
        console.log(standByPower, 'standByPower');
    }
    return (
        <>
            <h2>Supplier Registration</h2>
            <div className='card'>
                <div className='card-body'>
                    <div className='row'>
                        <div className='col-4'>
                            <input type="checkbox" onClick={(e) => selectType(e, 'supplier')} className='form-check-input' id="supplierCheck" disabled={showSupplier} /> &nbsp;
                            <label className='form-check-label' htmlFor="supplierCheck">Supplier</label>
                        </div>
                        <div className='col-4'>
                            <input type="checkbox" onClick={(e) => selectType(e, 'subcontractor')} className='form-check-input' id="subcontractorCheck" disabled={showSubcontractor} /> &nbsp;
                            <label className='form-check-label' htmlFor="subcontractorCheck">Subcontractor</label>
                        </div>
                        <div className='col-4'>
                            <input type="checkbox" onClick={(e) => selectType(e, 'customer')} className='form-check-input' id="customerCheck" disabled={showCustomer} /> &nbsp;
                            <label className='form-check-label' htmlFor="customerCheck">Customer</label>
                        </div>
                    </div>
                </div>
            </div>
            {type && (< div >
                <div className='card mt-5 mb-5' >
                    <div className='card-body'>
                        <div className='card mt-4'>
                            <div className='card-body'>
                                <div className='row'>
                                    <div className='col-4'>
                                        <input type="radio" onChange={() => SupTyp('General')}
                                            className='form-check-input' id='GeneralSupplierCheck' name="suplierType" checked={supplierType === 'General'} /> &nbsp;
                                        <label htmlFor="GeneralSupplierCheck" style={{ color: 'brown', backgroundColor: 'white' }} >General Supplier</label>
                                    </div>
                                    <div className='col-4'>
                                        <input type="radio" onChange={() => SupTyp('Production')} className='form-check-input' id="ProductionSupplierCheck" name="suplierType" checked={supplierType === 'Production'} /> &nbsp;
                                        <label htmlFor="ProductionSupplierCheck" style={{ color: 'brown', backgroundColor: 'white' }} >Production Supplier</label>
                                    </div>
                                    <div className='col-4'>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='mt-5' id='tab'>
                            <ul className='nav nav-tabs' id="tab" role='tablist'>
                                <li className='nav-item' role="presentation">
                                    <button className='nav-link active' data-bs-toggle="tab" data-bs-target="#general" type='button' role='tab'>
                                        General
                                    </button>
                                </li>
                                <li className='nav-item' role="presentation">
                                    <button className='nav-link' data-bs-toggle="tab" data-bs-target="#Commercial" type='button' role="tab">
                                        Commercial
                                    </button>
                                </li>
                                {productionSupplier &&
                                    <li className='nav-item' role='presentation' >
                                        <button className='nav-link' data-bs-toggle="tab" data-bs-target="#Technical">
                                            Technical
                                        </button>
                                    </li>
                                }
                            </ul>
                            <div className='tab-content mt-3' >
                                <div className='tab-pane fade show active' id="general" role="tabpanel">
                                    <div className="row mt-4 " style={{ marginLeft: '30px', marginRight: '30px', backgroundColor: 'white' }} >
                                        <div className="col-4">
                                            <label htmlFor="">Supplier Code</label>
                                            <input type="text" className="form-control form-control-sm" value={supCode} name="" id="" readOnly />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Supplier Name</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setSupplierName(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Contact Person</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setContactPerson(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className='row mt-4' style={{ marginLeft: '30px', marginRight: '30px' }} >
                                        <div className='col-4'>
                                            <label htmlFor="contactNo">Contact No</label>
                                            <input type="text" className='form-control form-control-sm' id="contactNo" onChange={(e) => setContactNo(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="email">E-Mail</label>
                                            <input type="text" className='form-control form-control-sm' id="email" onChange={(e) => setEmail(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="website">Website</label>
                                            <input type="text" className='form-control form-control-sm' id="website" onChange={(e) => setWebsite(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className='row mt-4' style={{ marginLeft: '30px', marginRight: '30px' }} >
                                        <div className='col-4'>
                                            <label htmlFor="year">Establishment Year</label>
                                            <input type="text" className='form-control form-control-sm' id="year" onChange={(e) => setEstablishmentYear(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="executiveName">Executive Name</label>
                                            <input type="text" className='form-control form-control-sm' id="executiveName" onChange={(e) => setExecutiveName(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="majorCustomer">Major Customer</label>
                                            <input type="text" className='form-control form-control-sm' id="majorCustomer" onChange={(e) => setMajorCustomer(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className='row mt-4' style={{ marginLeft: '30px', marginRight: '30px' }}>
                                        <div className='col-4'>
                                            <label htmlFor="">Company Address</label>
                                            <textarea name="" id="" className='form-control form-control-sm' rows={'1'} onChange={(e) => setCompanyAddress(e.target.value)} ></textarea>
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Country</label>
                                            <select name="" id="" className='form-select form-select-sm' onChange={(e) => state(e)}>
                                                <option value="" >--Select--</option>
                                                {countryArray.map((country) => (
                                                    <option key={country.countryid} value={country.countryid} >{country.countryname}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">State</label>
                                            <select name="" id="" className='form-select form-select-sm' onChange={(e) => area(e)}>
                                                <option value="">--Select--</option>
                                                {stateArray.map((state) => (
                                                    <option key={state.stateid} value={state.stateid}>{state.statename}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className='row mt-4 mb-4' style={{ marginLeft: '30px', marginRight: '30px' }}>
                                        <div className='col-4'>
                                            <label htmlFor="">Area/City</label>
                                            <select name="" className='form-select form-select-sm' id="" onChange={(e) => areaID(e)} >
                                                <option value="">--Select--</option>
                                                {areaArray.map((area) => (
                                                    <option key={area.areaid} value={area.areaid}>{area.areaname}</option>
                                                ))
                                                }
                                            </select>
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Pin Code</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setPinCode(e.target.value)} />
                                        </div>
                                        <div className='col-4'>

                                        </div>
                                    </div>
                                </div>
                                <div className='tab-pane fade' id="Commercial" role="tabpanel">
                                    <div className='row mt-4'>
                                        <div className='col-4'>
                                            <label htmlFor="">Total Capital Investment</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setTotalCapInv(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Bank Name and Address</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setBankName(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Bank details</label>
                                            <input type="file" className='form-control form-control-sm' accept='application/pdf' onChange={upload} />
                                        </div>
                                    </div>
                                    <div className='row mt-4'>
                                        <div className='col-4'>
                                            <label htmlFor="">Bank Account No</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setAccountNo(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">IFSC Code</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setIfscCode(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Company Address Proof</label>
                                            <select name="" id="" className='form-select form-select-sm' onChange={(e) => companyAddressfun(e)}>
                                                <option value="">--Select--</option>
                                                {companyAddressArray.map((company) => (
                                                    <option key={company.id} value={company.id}>{company.companyAddressProof}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className='row mt-4'>
                                        <div className='col-4'>
                                            <label htmlFor="">Company Address Proof Attachment</label>
                                            <input type="file" className='form-control form-control-sm' accept='application/pdf' onChange={upload} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Pan Card No</label>
                                            <input type="text" className='form-control form-control-sm' onChange={(e) => setPanCardNo(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Pan Card Attachment</label>
                                            <input type="file" className='form-control form-control-sm' name="" id="" accept='application/pdf' onChange={upload} />
                                        </div>
                                    </div>
                                    <div className='row mt-4'>
                                        <div className='col-4'>
                                            <label htmlFor="">Organisational Type</label>
                                            <select name="" id="" className='form-select form-select-sm' onChange={OrganisationTypeFun}>
                                                <option value="">--Select--</option>
                                                {organisationArray.map((organ) => (
                                                    <option key={organ.id} value={organ.id}>{organ.orgname}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Organisatinal Status</label>
                                            <select name="" id="" className='form-select form-select-sm' onChange={organisationStatusFun}>
                                                <option value="">--Select--</option>
                                                {organStatusArray.map((status) => (
                                                    <option key={status.id} value={status.id} >{status.orgstatus}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Service Type</label>
                                            <select name="" id="" className='form-select form-select-sm' onChange={serviceTypeFun}>
                                                <option value="">--Select--</option>
                                                {serviceType.map((type) => (
                                                    <option key={type.id} value={type.id}>{type.service_type}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className='row mt-4'>
                                        <div className='col-4'>
                                            <label htmlFor="">Currency Type</label>
                                            <select name="" id="" className='form-select form-select-sm' onChange={currencyType}>
                                                <option value="">--Select--</option>
                                                {currencyArray.map((currency) => (
                                                    <option key={currency.currid} value={currency.currid} >{currency.CurrDesc}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Credit Period</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setCreditPeriod(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                        </div>
                                    </div>
                                    <div className='card mt-4 mb-4'>
                                        <div className='card-body' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                            <div className='row'>
                                                <div className='col-6' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                                    <label htmlFor="" style={{ backgroundColor: 'rgb(252, 249, 249)' }}>Party Type</label>
                                                    <select name="" id="" className='form-select form-select-sm' onChange={partyTypeFun} >
                                                        <option value="">--Select--</option>
                                                        {partyType.map((type) => (
                                                            <option key={type.CTypeId} value={type.CTypeId} >{type.xxx}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className='col-6' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                                    <label htmlFor="" style={{ backgroundColor: 'rgb(252, 249, 249)' }}>Ledger group</label>
                                                    <select name="" id="" className='form-select form-select-sm' onChange={ledgerGroupFun}>
                                                        <option value="">--Select--</option>
                                                        {ledgerGroupArray.map((ledger) => (
                                                            <option key={ledger.AccountId} value={ledger.AccountId} >{ledger.xxx}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='tab-pane fade' id="Technical" role="tabpanel" >
                                    <div className='row mt-4'>
                                        <div className='col-4'>
                                            <label htmlFor="">Machinery Details</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setMachineryDetails(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Measuring Inst.Details</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setMeasuringIns(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Quality system</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setQualitySystem(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className='text-center mt-3' >
                                        <h4 style={{ color: 'brown', backgroundColor: 'white' }}>Organisational Chart</h4>
                                    </div>
                                    <div className='card mt-3' style={{ marginLeft: '-1px', marginRight: '-1px', backgroundColor: 'rgb(252, 249, 249)' }}>
                                        <div className='card-body' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                            <h4 style={{ color: 'brown', textAlign: 'center' }}>Man Power Details</h4>
                                            <div className='row' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                                <div className='col-6' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                                    <label htmlFor="" style={{ backgroundColor: 'rgb(252, 249, 249)' }}>Production</label>
                                                    <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setProduction(e.target.value)} />
                                                </div>
                                                <div className='col-6' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                                    <label htmlFor="" style={{ backgroundColor: 'rgb(252, 249, 249)' }} >Quality</label>
                                                    <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setQuality(e.target.value)} />
                                                </div>
                                            </div>
                                            <div className='row mt-4 mb-4'>
                                                <div className='col-6' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                                    <label htmlFor="" style={{ backgroundColor: 'rgb(252, 249, 249)' }}>Others</label>
                                                    <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setOthers(e.target.value)} />
                                                </div>
                                                <div className='col-6' style={{ backgroundColor: 'rgb(252, 249, 249)' }}>
                                                    <label htmlFor="" style={{ backgroundColor: 'rgb(252, 249, 249)' }}>Total</label>
                                                    <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setTotal(e.target.value)} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='row mt-4'>
                                        <div className='col-6'>
                                            <label htmlFor="">Weekly holiday</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setWeeklyHoliday(e.target.value)} />
                                        </div>
                                        <div className='col-6'>
                                            <label htmlFor="">Working hours</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setWorkingHours(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className='row mt-4'>
                                        <div className='col-6'>
                                            <label htmlFor="">Shift Details</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setShiftDetails(e.target.value)} />
                                        </div>
                                        <div className='col-6'>
                                            <label htmlFor="">Shift Timings</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setShiftTimings(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className='row mt-4'>
                                        <div className='col-4'>
                                            <label htmlFor="">Expansion Plan</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setExpansionPlan(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Sanction Power Avl</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setSanctionPowerAvl(e.target.value)} />
                                        </div>
                                        <div className='col-4'>
                                            <label htmlFor="">Stand By Power</label>
                                            <input type="text" className='form-control form-control-sm' name="" id="" onChange={(e) => setStandByPower(e.target.value)} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
                <div className='text-end mb-4'>
                    <button className='btn btn-success' style={{ marginRight: '10px' }} onClick={save} >Save</button>
                    <button className='btn btn-danger' style={{ marginRight: '30px' }}>Clear</button>
                </div>
            </div>
            )
            }
        </>
    )
}
export default SupplierRegistration